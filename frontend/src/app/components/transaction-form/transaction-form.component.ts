import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Transaction } from '../../services/transaction.service';

@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transaction-form.component.html',
  styleUrls: ['./transaction-form.component.css']
})
export class TransactionFormComponent {
  @Input() transaction: Transaction | null = null;
  @Output() onSubmit = new EventEmitter<Transaction>();
  @Output() onCancel = new EventEmitter<void>();

  formData: Transaction = {
    title: '',
    type: 'entrada',
    category: '',
    value: 0,
    date: new Date()
  };

  ngOnChanges() {
    if (this.transaction) {
      this.formData = { ...this.transaction };
    } else {
      this.resetForm();
    }
  }

  submitForm() {
    if (this.formData.title && this.formData.category && this.formData.value > 0) {
      this.onSubmit.emit(this.formData);
      this.resetForm();
    }
  }

  cancel() {
    this.resetForm();
    this.onCancel.emit();
  }

  resetForm() {
    this.formData = {
      title: '',
      type: 'entrada',
      category: '',
      value: 0,
      date: new Date()
    };
  }
}
