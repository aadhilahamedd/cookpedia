const testimonials = require('../model/testimonyModel')

exports.addTestimonyController = async (req, res) => {
    console.log("inside addTestimonyController");

    const { name, email, message } = req.body

    try {

        const newTestimony = new testimonials({ name, email, message })
        await newTestimony.save()
        res.status(200).json(newTestimony)
    }
    catch (err) {
        res.status(401).json(err)
    }

}

exports.getApprovedTestimonialController = async (req, res) => {
    console.log("inside getApprovedTestimonialController");

    try {
        const result = await testimonials.find({ status: "Approved" })
        res.status(200).json(result)
    }
    catch (err) {
        res.status(401).json(err)
    }
}

exports.updateStatusController = async (req, res) => {
    console.log('inside updateStatusController');

    const { id } = req.params
    const { status } = req.query

    try {
        const existingFeedback = await testimonials.findById({ _id: id })
        existingFeedback.status = status
        await existingFeedback.save()
        res.status(200).json(existingFeedback)
    }
    catch (err) {
        res.status(401).json(err)
    }

}
