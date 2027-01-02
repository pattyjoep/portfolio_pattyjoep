import { Component, ChangeDetectionStrategy } from "@angular/core";
import { DataService } from "../../../services/data/data.service";
import { IndividualComponent } from "../../../../models/individual-component.model";

@Component({
    selector: "app-component-playground",
    templateUrl: "./component-playground.component.html",
    styleUrl: "./component-playground.component.scss",
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false,
})
export class ComponentPlaygroundComponent {
    individualComponents: IndividualComponent[];

    constructor(private dataService: DataService) {
        this.individualComponents = this.dataService.individualComponents;
    }
}
