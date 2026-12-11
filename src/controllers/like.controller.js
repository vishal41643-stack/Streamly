
import { isValidObjectId } from "mongoose";

import { Like } from "../models/like.model.js";
import { Video } from "../models/video.model.js";
import { Comment } from "../models/comment.model.js";
import { Tweet } from "../models/tweet.model.js";

import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";


// Common function for toggling likes
const toggleLike = async (targetField, targetId, userId) => {

    if (!isValidObjectId(targetId)) {
        throw new ApiError(400, "Invalid ID");
    }

    const existingLike = await Like.findOne({
        [targetField]: targetId,
        likedBy: userId
    });

    // If already liked, remove the like
    if (existingLike) {
        await Like.findByIdAndDelete(existingLike._id);

        return false;
    }

    // Otherwise, create a new like
    await Like.create({
        [targetField]: targetId,
        likedBy: userId
    });

    return true;
};


// Toggle video like
const toggleVideoLike = asyncHandler(async (req, res) => {

    const { videoId } = req.params;
    const userId = req.user._id;

    const videoExists = await Video.exists({ _id: videoId });

    if (!videoExists) {
        throw new ApiError(404, "Video not found");
    }

    const isLiked = await toggleLike("video", videoId, userId);

    return res.status(200).json(
        new ApiResponse(
            200,
            { isLiked },
            isLiked ? "Video liked successfully" : "Video unliked successfully"
        )
    );
});


// Toggle comment like
const toggleCommentLike = asyncHandler(async (req, res) => {

    const { commentId } = req.params;
    const userId = req.user._id;

    const commentExists = await Comment.exists({ _id: commentId });

    if (!commentExists) {
        throw new ApiError(404, "Comment not found");
    }

    const isLiked = await toggleLike("comment", commentId, userId);

    return res.status(200).json(
        new ApiResponse(
            200,
            { isLiked },
            isLiked ? "Comment liked successfully" : "Comment unliked successfully"
        )
    );
});


// Toggle tweet like
const toggleTweetLike = asyncHandler(async (req, res) => {

    const { tweetId } = req.params;
    const userId = req.user._id;

    const tweetExists = await Tweet.exists({ _id: tweetId });

    if (!tweetExists) {
        throw new ApiError(404, "Tweet not found");
    }

    const isLiked = await toggleLike("tweet", tweetId, userId);

    return res.status(200).json(
        new ApiResponse(
            200,
            { isLiked },
            isLiked ? "Tweet liked successfully" : "Tweet unliked successfully"
        )
    );
});


// Get all liked videos of logged-in user
const getLikedVideos = asyncHandler(async (req, res) => {

    const userId = req.user._id;

    const likes = await Like.find({
        likedBy: userId,
        video: { $ne: null }
    })
    .sort({ createdAt: -1 })
    .populate({
        path: "video",
        populate: {
            path: "owner",
            select: "username fullName avatar"
        }
    });

    const likedVideos = likes
        .filter((like) => like.video)
        .map((like) => ({
            likeId: like._id,
            likedAt: like.createdAt,
            video: like.video
        }));

    return res.status(200).json(
        new ApiResponse(
            200,
            likedVideos,
            "Liked videos fetched successfully"
        )
    );
});


export {
    toggleCommentLike,
    toggleTweetLike,
    toggleVideoLike,
    getLikedVideos
};
