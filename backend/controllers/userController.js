import Subscription from "../models/Subscription.js";

export const getUserSubscriptions = async (req, res) => {
  try {
    const userId = req.params.id;
    const subs = await Subscription.find({ userId }).populate("serviceId");
    res.json(subs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
