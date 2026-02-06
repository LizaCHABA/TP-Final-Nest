import { Injectable } from '@nestjs/common';

export interface Task {
  id: number;
  title: string;
  startedAt: Date;
  isCompleted: boolean;
}

@Injectable()
export class TaskService {
  private tasks: Task[] = [];

  findAll(): Task[] {
    return this.tasks;
  }

  findByTitle(title: string): Task | undefined {
    return this.tasks.find(task => task.title === title);
  }

  create(task: Task): Task {
    this.tasks.push(task);
    return task;
  }

  update(id: number, updateData: Partial<Task>): Task | undefined {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      Object.assign(task, updateData);
    }
    return task;
  }

  delete(id: number): boolean {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tasks.splice(index, 1);
      return true;
    }
    return false;
  }
}
