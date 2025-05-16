import { Component, input } from '@angular/core';
import { PageContent } from '../../models/page.model';
import { ImageSliderComponent } from '../image-slider/image-slider.component';
import { InputSectionComponent } from '../input-section/input-section.component';
import { InputStepperComponent } from '../input-stepper/input-stepper.component';
import { ExpandComponent } from '../ui/expand/expand.component';
import { IFrameComponent } from '../ui/iframe/iframe.component';
import { MarkdownComponent } from '../ui/markdown/markdown.component';

@Component({
  selector: 'app-content',
  standalone: true,
  imports: [
      ExpandComponent,
      IFrameComponent,
      ImageSliderComponent,
      InputSectionComponent,
      InputStepperComponent,
      MarkdownComponent
  ],
  templateUrl: './content.component.html',
  styleUrl: './content.component.scss'
})
export class ContentComponent {
  content = input([] as PageContent[], { alias: 'content' });
}
