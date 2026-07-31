import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface InteractionMaterial {
  id: number;
  fileName: string;
  fileUrl: string;
}

export interface InteractionSample {
  id: number;
  sampleName: string;
}

export interface InteractionResponse {
  name: string;
  interactionType: string;
  date: string;
  time: string;
  attendees: string;
  topics: string;
  sentiment: string;
  outcomes: string;
  followUp: string;
  materials: InteractionMaterial[];
  samples: InteractionSample[];
}

@Injectable({
  providedIn: 'root',
})
export class InteractionService {
  private http = inject(HttpClient);
  getInteraction(id: number): Observable<InteractionResponse> {
    // return of({
    //   name: 'Dr. John Smith',
    //   interactionType: 'offline',
    //   date: '2026-07-16',
    //   time: '14:30',
    //   attendees: 'Dr. John Smith, Nurse Mary',
    //   topics: 'Discussed new treatment options and product benefits.',
    //   sentiment: 'positive',
    //   outcomes: 'Doctor agreed to evaluate the product.',
    //   followUp: 'Schedule another meeting next month.',
    //   materials: [
    //     {
    //       id: 1,
    //       fileName: 'Product_Brochure.pdf',
    //       fileUrl: 'https://example.com/files/Product_Brochure.pdf',
    //     },
    //     {
    //       id: 2,
    //       fileName: 'Clinical_Study.pdf',
    //       fileUrl: 'https://example.com/files/Clinical_Study.pdf',
    //     },
    //   ],
    //   samples: [
    //     { id: 101, sampleName: 'Sample Kit A' },
    //     { id: 102, sampleName: 'Sample Kit B' },
    //   ],
    // });

    return this.http.get<InteractionResponse>(
      `http://localhost:8000/interaction/${id}`
    );
  }

  updateInteraction(id: number,interaction: InteractionResponse): Observable<any> {
    return this.http.put(
      `http://localhost:8000/interaction/${id}`,
      interaction
    );
  }

  postInteractionText(text_payload: string): Observable<any> {
    return this.http.post(
      `http://localhost:8000/interaction/text`,
      { interaction_text_payload: text_payload }
    );
  }
}
