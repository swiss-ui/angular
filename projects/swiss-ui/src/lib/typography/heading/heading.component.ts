import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  input,
} from '@angular/core';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
export type HeadingWeight = 'normal' | 'medium' | 'semibold' | 'bold';
export type TextAlign = 'left' | 'center' | 'right' | 'justify';

@Component({
  selector: 'swiss-heading',
  standalone: true,
  template: `
    @switch (level()) {
      @case (1) {
        <h1 [attr.data-size]="size()" [attr.data-weight]="weight()" [attr.data-align]="align()">
          <ng-content />
        </h1>
      }
      @case (2) {
        <h2 [attr.data-size]="size()" [attr.data-weight]="weight()" [attr.data-align]="align()">
          <ng-content />
        </h2>
      }
      @case (3) {
        <h3 [attr.data-size]="size()" [attr.data-weight]="weight()" [attr.data-align]="align()">
          <ng-content />
        </h3>
      }
      @case (4) {
        <h4 [attr.data-size]="size()" [attr.data-weight]="weight()" [attr.data-align]="align()">
          <ng-content />
        </h4>
      }
      @case (5) {
        <h5 [attr.data-size]="size()" [attr.data-weight]="weight()" [attr.data-align]="align()">
          <ng-content />
        </h5>
      }
      @default {
        <h6 [attr.data-size]="size()" [attr.data-weight]="weight()" [attr.data-align]="align()">
          <ng-content />
        </h6>
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class SwissHeadingComponent {
  level = input<HeadingLevel>(1);
  size = input<HeadingSize | null>(null);
  weight = input<HeadingWeight | null>(null);
  align = input<TextAlign | null>(null);
}
