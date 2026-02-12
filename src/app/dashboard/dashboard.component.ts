import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule], // ✅ REQUIRED
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent {
  items: string[] = [];
  newItem = '';
  editIndex: number | null = null;

  addItem() {
    if (!this.newItem.trim()) return;
    this.items.push(this.newItem);
    this.newItem = '';
  }

  editItem(index: number) {
    this.newItem = this.items[index];
    this.editIndex = index;
  }

  updateItem() {
    if (this.editIndex !== null) {
      this.items[this.editIndex] = this.newItem;
      this.newItem = '';
      this.editIndex = null;
    }
  }

  deleteItem(index: number) {
    this.items.splice(index, 1);
  }
}
