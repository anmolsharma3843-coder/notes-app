import e from "express";
import { addNotes, deleteNotes, editNotes, getNotes } from "../Controllers/notescontroller.js";

const route=e.Router();

route.get('/',getNotes)
route.post('/',addNotes);
route.patch('/:id',editNotes)
route.delete('/:id',deleteNotes)


export default route;