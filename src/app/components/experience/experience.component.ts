import { Component, ChangeDetectionStrategy } from "@angular/core";
import { DataService } from "../../services/data/data.service";

@Component({
    selector: "app-experience",
    templateUrl: "./experience.component.html",
    styleUrl: "./experience.component.scss",
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false,
})
export class ExperienceComponent {
    constructor(public data: DataService) {}
}
