import { Router, Request, Response } from "express";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../util/firebaseConfig";


const router = Router();

router.post("/add", async (req: Request, res: Response) => {
  try {
    const data = req.body;
    const docRef = await addDoc(collection(db, "todos"), data);
    res.status(201).json({ id: docRef.id, ...data });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/all", async (req: Request, res: Response) => {
  try {
    const Alldocs = await getDocs(collection(db, "todos"));
    const items = Alldocs.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    res.json(items);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/update/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const newData = req.body;
    const docRef = doc(db, "todos", id);

    await updateDoc(docRef, newData);
    res.json({ id, ...newData });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/delete/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const docRef = doc(db, "todos", id);
    await deleteDoc(docRef);
    res.json({ message: `Document with id ${id} deleted` });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
