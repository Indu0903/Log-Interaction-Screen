import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InteractionService } from '../interaction.service';


@Component({
  selector: 'app-log-interaction-screen-ai-chat',
  imports: [FormsModule],
  templateUrl: './log-interaction-screen-ai-chat.html',
  styleUrl: './log-interaction-screen-ai-chat.css',
})
export class LogInteractionScreenAIChat {
  inputDescription = '';
  descriptions: string[] = [];
  description = '';

  @Output() log = new EventEmitter<number>();
  private readonly interactionService = inject(InteractionService);

  onLogClick(): void {
    const text = this.inputDescription.trim();

    if (!text) {
      this.inputDescription = '';
      return;
    }

    this.descriptions.push(text);
    
    this.postText(text);

    this.inputDescription = '';
  }

  postText(text_payload: string): void {
    this.interactionService.postInteractionText(text_payload).subscribe({
      next: (response) => {
        console.log('Response from backend:', response);
        this.description = response.description;
        this.log.emit(response.id);
      },
      error: (error) => {
        console.error('Error posting text:', error);
      },
    });
  }

}
