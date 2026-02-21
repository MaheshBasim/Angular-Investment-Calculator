import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { investmentInput } from '../investment-input.model';
import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css',
})
export class UserInputComponent {
  @Output() calculate = new EventEmitter<investmentInput>();

  enteredinitialInvestment = signal('0');
  enteredannualInvestment = signal('0');
  enteredexpectedReturn = signal('5');
  enteredDuration = signal('10');

  // enteredinitialInvestment = '0';
  // enteredannualInvestment = '0';
  // enteredexpectedReturn = '5';
  // enteredDuration = '10';

  constructor(private investmentService: InvestmentService) {}

  onSubmit() {
    this.investmentService.CalculateInvestmentResults({
      initialInvestment: +this.enteredinitialInvestment(),
      annualInvestment: +this.enteredannualInvestment(),
      expectedReturn: +this.enteredexpectedReturn(),
      duration: +this.enteredDuration(),
    });
    this.enteredinitialInvestment.set('0');
    this.enteredannualInvestment.set('0');
    this.enteredexpectedReturn.set('5');
    this.enteredDuration.set('10');
  }
}
