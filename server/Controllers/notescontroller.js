import { Notes } from "../Models/NotesSchema.js";

export const addNotes=async(req,res)=>{
 try {
    const {title, description, color}=req.body;
    if(!title || !description){
        res.status(400).json({"message":"Please fill all the inputs"});
        return
    }
    const new_note=await Notes.create({
        title, description, color
    })
   res.status(201).json(new_note)
 } catch (error) {
    res.status(500).json("Internal server error");
 }   
}
export const editNotes=async(req,res)=>{
 try {
    const {id} =req.params;
    const update=req.body;
    const updatenote=await Notes.findByIdAndUpdate(id, {$set : update}, {new: true})
    if(!updatenote){
        res.status(400).json({"message":"Note is not found"});
        return
    }
   res.status(200).json(updatenote)
 } catch (error) {
    res.status(500).json("Internal server error");
 }   
}
export const deleteNotes = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedNote = await Notes.findByIdAndDelete(id);

    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getNotes=async(req,res)=>{
 try {
    const notes=await Notes.find()
    if(!notes){
        res.status(400).json({"message":"Notes are not found"});
        return
    }
   res.status(201).json(notes)
 } catch (error) {
    res.status(500).json("Internal server error");
 }   
}

