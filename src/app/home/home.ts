import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  IgxColumnActionsComponent,
  IgxColumnComponent,
  IgxColumnHidingDirective,
  IgxColumnPinningDirective,
} from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { IgxRadioComponent } from '@infragistics/igniteui-angular/radio';
import { DATA } from './customers';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IgxGridComponent,
    IgxColumnComponent,
    IgxColumnActionsComponent,
    IgxColumnHidingDirective,
    IgxColumnPinningDirective,
    IgxRadioComponent,
  ],
})
export class Home {
  protected readonly data = signal(DATA);
}
