import { Component, ChangeDetectionStrategy } from "@angular/core";
import { DataService } from "../../services/data/data.service";

@Component({
    selector: "app-navbar",
    templateUrl: "./navbar.component.html",
    styleUrl: "./navbar.component.scss",
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false,
})
export class NavbarComponent {
    constructor(public data: DataService) {}
}
