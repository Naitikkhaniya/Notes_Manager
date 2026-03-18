import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Note {
  title: string;
  content: string;
  tags: string[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  notes: Note[] = [];

  title: string = '';
  content: string = '';
  tagInput: string = '';
  searchTag: string = '';

  editIndex: number | null = null;

  constructor() {

    if (typeof window !== 'undefined') {

      const savedNotes = localStorage.getItem('notes');

      if (savedNotes) {
        this.notes = JSON.parse(savedNotes);
      }

    }

  }



  addNote() {

    if (!this.title || !this.content) return;

    const tagsArray = this.tagInput
      .split(',')
      .map(tag => tag.trim().toLowerCase());

    if (this.editIndex !== null) {

      this.notes[this.editIndex] = {
        title: this.title,
        content: this.content,
        tags: tagsArray
      };

      this.editIndex = null;

    } else {

      this.notes.push({
        title: this.title,
        content: this.content,
        tags: tagsArray
      });

    }

    localStorage.setItem('notes', JSON.stringify(this.notes));

    this.title = '';
    this.content = '';
    this.tagInput = '';
  }

  editNote(index: number) {

    const note = this.notes[index];

    this.title = note.title;
    this.content = note.content;

    this.editIndex = index;
  }


  deleteNote(index: number) {

    this.notes.splice(index, 1);

    if (typeof window !== 'undefined') {
      localStorage.setItem('notes', JSON.stringify(this.notes));
    }

  }



}
