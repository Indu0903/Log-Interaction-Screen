import { Component } from '@angular/core';
import { LogInteractionScreenForm } from "../log-interaction-screen-form/log-interaction-screen-form";
import { LogInteractionScreenAIChat } from "../log-interaction-screen-ai-chat/log-interaction-screen-ai-chat";


@Component({
  selector: 'app-log-interaction-screen',
  imports: [LogInteractionScreenForm, LogInteractionScreenAIChat],
  templateUrl: './log-interaction-screen.html',
  styleUrl: './log-interaction-screen.css',
})
export class LogInteractionScreen {}
