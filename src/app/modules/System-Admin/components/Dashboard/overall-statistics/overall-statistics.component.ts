import { Component, Input } from '@angular/core';
import { overAll } from '../../../shared/interfaces/dashboardStatistcs.interface';

@Component({
  selector: 'overall-statistics',
  templateUrl: './overall-statistics.component.html',
  styleUrls: ['./overall-statistics.component.scss']
})
export class OverallStatisticsComponent {
@Input('overall')overall:overAll
}
