import { Request } from "express";
import { Idea } from "../models/ideas/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createIdea = asyncHandler(async (req, res) => {
    const {title, description} = req.body;
    const idea = await Idea.create({owner: req.user._id, title, description});
    return res.status(201).json(idea);
})

export const getIdeas = asyncHandler(async (req, res) => {
    const ideas = await Idea.find({owner:req.user.id}).sort({createdAt: -1});
    return res.json(ideas);

})

export const getIdea = asyncHandler(async (req, res) =>{
    const idea = await Idea.findOne({_id: req.params.id, owner:req.user._id});
    if (!idea) return res.status(404).json({message: 'Idea entry not found'});
    res.json(idea)
;})

export const deleteIdea = asyncHandler(async (req, res) => {
    const idea = await Idea.findOneAndDelete({_id:req.params.id, user:req.user._id});
    if (!idea) return res.status(404).json({message: 'idea not found'});
    res.json({ message: 'idea entry deleted'})
})