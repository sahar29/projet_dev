import { Component } from '@angular/core';
import { StudentsService } from './students.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule],
  template: `<h2>Students works</h2>`
})
export class StudentsComponent {

  students: any[] = [];

  constructor(private service: StudentsService) {}
  ngOnInit() {
    this.loadStudents();
  }

  async loadStudents() {
    this.students = await this.service.getAll();
  }

  async addStudent(student: any) {
    await this.service.create(student);
    await this.loadStudents();
  }

  async updateStudent(id: string, data: any) {
    await this.service.update(id, data);
    await this.loadStudents();
  }

  async deleteStudent(id: string) {
    await this.service.delete(id);
    await this.loadStudents();
  }
}
