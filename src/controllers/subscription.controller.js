
import { isValidObjectId } from "mongoose";
import { User } from "../models/user.model.js";
import { Subscription } from "../models/subscription.model.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";


// 1. Toggle Subscription (Subscribe / Unsubscribe)

const toggleSubscription = asyncHandler(async (req, res) => {

    const { channelId } = req.params;

    // Validate channel ID
    if (!isValidObjectId(channelId)) {
        throw new ApiError(400, "Invalid channel ID");
    }

    // Logged-in user ID
    const subscriberId = req.user._id;

    // Check whether channel exists
    const channel = await User.findById(channelId);

    if (!channel) {
        throw new ApiError(404, "Channel does not exist");
    }

    // User cannot subscribe to their own channel
    if (subscriberId.toString() === channelId) {
        throw new ApiError(400, "You cannot subscribe to yourself");
    }

    // Check existing subscription
    const existingSubscription = await Subscription.findOne({
        subscriber: subscriberId,
        channel: channelId
    });

    // If already subscribed, unsubscribe
    if (existingSubscription) {

        await Subscription.findByIdAndDelete(existingSubscription._id);

        return res.status(200).json(
            new ApiResponse(
                200,
                { subscribed: false },
                "Unsubscribed successfully"
            )
        );
    }

    // Otherwise create new subscription
    const subscription = await Subscription.create({
        subscriber: subscriberId,
        channel: channelId
    });

    return res.status(200).json(
        new ApiResponse(
            200,
            { subscribed: true, subscription },
            "Subscribed successfully"
        )
    );

});


// 2. Get all subscribers of a channel

const getUserChannelSubscribers = asyncHandler(async (req, res) => {

    const { channelId } = req.params;

    // Validate channel ID
    if (!isValidObjectId(channelId)) {
        throw new ApiError(400, "Invalid channel ID");
    }

    // Check whether channel exists
    const channel = await User.findById(channelId);

    if (!channel) {
        throw new ApiError(404, "Channel does not exist");
    }

    // Find all subscribers of this channel
    const subscribers = await Subscription.find({
        channel: channelId
    }).populate(
        "subscriber",
        "username fullname avatar"
    );

    return res.status(200).json(
        new ApiResponse(
            200,
            subscribers,
            "Subscribers fetched successfully"
        )
    );

});


// 3. Get all channels subscribed by a user

const getSubscribedChannels = asyncHandler(async (req, res) => {

    const { subscriberId } = req.params;

    // Validate subscriber ID
    if (!isValidObjectId(subscriberId)) {
        throw new ApiError(400, "Invalid subscriber ID");
    }

    // Check whether user exists
    const user = await User.findById(subscriberId);

    if (!user) {
        throw new ApiError(404, "User does not exist");
    }

    // Find all channels subscribed by this user
    const subscribedChannels = await Subscription.find({
        subscriber: subscriberId
    }).populate(
        "channel",
        "username fullname avatar"
    );

    return res.status(200).json(
        new ApiResponse(
            200,
            subscribedChannels,
            "Subscribed channels fetched successfully"
        )
    );

});


export {
    toggleSubscription,
    getUserChannelSubscribers,
    getSubscribedChannels
};
