import { Controller,Get, Post,Patch, Delete, Body, Param, HttpCode, HttpStatus} from '@nestjs/common';
import { TaskService, Task } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { ApiTags, ApiBearerAuth, ApiParam, ApiResponse } from '@nestjs/swagger';

@ApiTags('tasks') 
@ApiBearerAuth('access-token')
@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  @ApiResponse({ status: 200, description: 'Liste de toutes les tâches', type: [CreateTaskDto] })
  getAllTasks(): Task[] {
    return this.taskService.findAll();
  }

  @Get('title/:title')
  @ApiParam({ name: 'title', description: 'Titre de la tâche à récupérer' })
  @ApiResponse({ status: 200, description: 'Tâche trouvée', type: CreateTaskDto })
  getTaskByTitle(@Param('title') title: string): Task | undefined {
    return this.taskService.findByTitle(title);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiResponse({ status: 201, description: 'Tâche créée avec succès', type: CreateTaskDto })
  createTask(@Body() createTaskDto: CreateTaskDto): Task {
    const newTask: Task = {
      id: Date.now(),
      ...createTaskDto,
    };
    return this.taskService.create(newTask);
  }

  @Patch(':id')
  @ApiParam({ name: 'id', description: 'ID de la tâche à modifier' })
  @ApiResponse({ status: 200, description: 'Tâche mise à jour', type: CreateTaskDto })
  updateTask(
    @Param('id') id: string,
    @Body() body: Partial<Task>,
  ): Task | undefined {
    return this.taskService.update(Number(id), body);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', description: 'ID de la tâche à supprimer' })
  @ApiResponse({ status: 204, description: 'Tâche supprimée avec succès' })
  deleteTask(@Param('id') id: string): void {
    this.taskService.delete(Number(id));
  }
}
