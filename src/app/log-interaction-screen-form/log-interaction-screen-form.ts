import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, NonNullableFormBuilder } from '@angular/forms';
import { InteractionSample, InteractionMaterial, InteractionService } from '../interaction.service';

@Component({
  selector: 'app-log-interaction-screen-form',
  imports: [ReactiveFormsModule],
  templateUrl: './log-interaction-screen-form.html',
  styleUrl: './log-interaction-screen-form.css',
})
export class LogInteractionScreenForm {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly interactionService = inject(InteractionService);

  readonly form = this.fb.group({
    name: [''],
    interactionType: [''],
    date: [''],
    time: [''],
    attendees: [''],
    topics: [''],
    sentiment: [''],
    outcomes: [''],
    sharedFiles: [''],
    followUp: [''],
  });

  readonly materials: InteractionMaterial[] = [];
  readonly samples: InteractionSample[] = [];

  interactionId!: number;

  openFilePicker(input: HTMLInputElement): void {
    input.click();
  }

  onMaterialSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files?.length) return;

    const newMaterials = Array.from(input.files).map((file, index) => ({
      id: this.materials.length + index + 1,
      fileName: file.name,
      fileUrl: '',
    }));

    this.materials.push(...newMaterials);
    input.value = '';
  }

  onSampleSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files?.length) return;

    const newSamples = Array.from(input.files).map((file, index) => ({
      id: this.samples.length + index + 1,
      sampleName: file.name,
    }));

    this.samples.push(...newSamples);
    input.value = '';
  }

  onSave(): void {
    const interaction = {
      ...this.form.getRawValue(),
      materials: this.materials,
      samples: this.samples,
    }

    this.interactionService.updateInteraction(this.interactionId, interaction).subscribe({
      next: (response) => {
        console.log('Updated successfully');
        return response
      },
      error: (error) => {
        console.error('Error updating interaction:', error);
      }
    })
  }

  public loadInteraction(id: number): void {
    this.interactionService.getInteraction(id).subscribe((response) => {
      this.interactionId = id;
      this.form.patchValue({
        name: response.name,
        interactionType: response.interactionType,
        date: response.date,
        time: response.time,
        attendees: response.attendees,
        topics: response.topics,
        sentiment: response.sentiment,
        outcomes: response.outcomes,
        followUp: response.followUp,
      });

      this.materials.splice(0, this.materials.length, ...response.materials);
      this.samples.splice(0, this.samples.length, ...response.samples);

      console.log('Interaction data loaded:', response);
    });
  }
}
