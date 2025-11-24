import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { TransactionService, Transaction, TransactionsResponse } from '../../services/transaction.service';
import { TransactionFormComponent } from '../transaction-form/transaction-form.component';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, TransactionFormComponent],
  templateUrl: './transaction-list.component.html',
  styleUrls: ['./transaction-list.component.css']
})
export class TransactionListComponent implements OnInit {
  transactions: Transaction[] = [];
  balance: number = 0;
  filterCategory: string = '';
  editingTransaction: Transaction | null = null;

  constructor(private transactionService: TransactionService) {}

  ngOnInit() {
    this.loadTransactions();
  }

  loadTransactions() {
    const category = this.filterCategory.trim();
    this.transactionService.getTransactions(category || undefined).subscribe({
      next: (response: TransactionsResponse) => {
        this.transactions = response.transactions;
        this.balance = response.balance;
      },
      error: (error) => console.error('Error loading transactions:', error)
    });
  }

  onFilterChange() {
    this.loadTransactions();
  }

  onCreateTransaction(transaction: Transaction) {
    this.transactionService.createTransaction(transaction).subscribe({
      next: () => {
        this.loadTransactions();
      },
      error: (error) => console.error('Error creating transaction:', error)
    });
  }

  onUpdateTransaction(transaction: Transaction) {
    if (this.editingTransaction && this.editingTransaction._id) {
      this.transactionService.updateTransaction(this.editingTransaction._id, transaction).subscribe({
        next: () => {
          this.editingTransaction = null;
          this.loadTransactions();
        },
        error: (error) => console.error('Error updating transaction:', error)
      });
    }
  }

  editTransaction(transaction: Transaction) {
    this.editingTransaction = { ...transaction };
  }

  deleteTransaction(id: string | undefined) {
    if (id && confirm('Deseja realmente excluir esta transação?')) {
      this.transactionService.deleteTransaction(id).subscribe({
        next: () => {
          this.loadTransactions();
        },
        error: (error) => console.error('Error deleting transaction:', error)
      });
    }
  }

  cancelEdit() {
    this.editingTransaction = null;
  }

  getBalanceClass(): string {
    return this.balance >= 0 ? 'positive' : 'negative';
  }
}
