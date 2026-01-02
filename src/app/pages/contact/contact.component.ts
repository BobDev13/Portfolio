import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
    msg = '';
  onSubmit(e: Event) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const data = Object.fromEntries(new FormData(form) as any);
    const isValid = form.checkValidity();
    this.msg = isValid ? 'Thanks! I will get back to you soon.' : 'Please fill all fields correctly.';
    if (isValid) form.reset();
  }
}
