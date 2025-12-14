import { db } from "../db.js";

export const getTasks = async (req, res) => {
  try {
    const [tasks] = await db.query(`
      SELECT tasks.*, users.name AS user_name
      FROM tasks
      JOIN users ON tasks.user_id = users.id
    `);
    res.json(tasks);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

export const createTask = async (req, res) => {
  try {
    const { user_id, title, description } = req.body;

    await db.execute(
      'INSERT INTO tasks (user_id, title, description) VALUES (?, ?, ?)',
      [user_id, title, description]
    );

    res.json({ message: 'Task created' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, title, description } = req.body;

    const fields = [];
    const values = [];

    if (status !== undefined) {
      fields.push('status=?');
      values.push(status);
    }

    if (title !== undefined) {
      fields.push('title=?');
      values.push(title);
    }

    if (description !== undefined) {
      fields.push('description=?');
      values.push(description);
    }

    if (fields.length === 0) {
      return res.status(400).json({ message: 'No fields to update' });
    }

    values.push(id);

    const sql = `UPDATE tasks SET ${fields.join(', ')} WHERE id=?`;
    await db.execute(sql, values);

    res.json({ message: 'Task updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};


export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    await db.execute('DELETE FROM tasks WHERE id=?', [id]);

    res.json({ message: 'Task deleted' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};