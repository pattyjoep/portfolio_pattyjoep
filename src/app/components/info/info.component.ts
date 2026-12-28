import { Component, ChangeDetectionStrategy } from "@angular/core";
import { DataService } from "../../services/data/data.service";

@Component({
    selector: "app-info",
    templateUrl: "./info.component.html",
    styleUrl: "./info.component.scss",
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false,
})
export class InfoComponent {
    constructor(public data: DataService) {}
}
