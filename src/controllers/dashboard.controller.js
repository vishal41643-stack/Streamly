
import mongoose from "mongoose";
import { Video } from "../models/video.model.js";
import { Subscription } from "../models/subscription.model.js";
import { Like } from "../models/like.model.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const getChannelStats = asyncHandler(async (req, res) => {

    // Get logged-in user's ID
    const channelId = req.user._id;

    // Validate channel ID
    if (!mongoose.isValidObjectId(channelId)) {
        throw new ApiError(400, "Invalid channel ID");
    }

    // Get total videos, total views and video IDs
    const videoStats = await Video.aggregate([
        {
            $match: {
                owner: new mongoose.Types.ObjectId(channelId)
            }
        },
        {
            $group: {
                _id: null,
                totalVideos: { $sum: 1 },
                totalViews: { $sum: "$views" },
                videoIds: { $push: "$_id" }
            }
        }
    ]);

    // Get total subscribers
    const totalSubscribers = await Subscription.countDocuments({
        channel: channelId
    });

    // Get IDs of all channel videos
    const videoIds = videoStats[0]?.videoIds || [];

    // Get total likes on channel videos
    const totalLikes = await Like.countDocuments({
        video: { $in: videoIds }
    });

    // Prepare dashboard statistics
    const stats = {
        totalVideos: videoStats[0]?.totalVideos || 0,
        totalViews: videoStats[0]?.totalViews || 0,
        totalSubscribers,
        totalLikes
    };

    return res.status(200).json(
        new ApiResponse(
            200,
            stats,
            "Channel statistics fetched successfully"
        )
    );
});


const getChannelVideos = asyncHandler(async (req, res) => {

    // Get logged-in user's ID
    const channelId = req.user._id;

    // Get pagination values from query parameters
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));

    // Calculate how many videos to skip
    const skip = (page - 1) * limit;

    // Fetch videos and total video count in parallel
    const [videos, totalVideos] = await Promise.all([
        Video.find({ owner: channelId })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),

        Video.countDocuments({ owner: channelId })
    ]);

    // Prepare pagination details
    const pagination = {
        totalVideos,
        currentPage: page,
        totalPages: Math.ceil(totalVideos / limit),
        limit
    };

    return res.status(200).json(
        new ApiResponse(
            200,
            {
                videos,
                pagination
            },
            "Channel videos fetched successfully"
        )
    );
});


export {
    getChannelStats,
    getChannelVideos
};
