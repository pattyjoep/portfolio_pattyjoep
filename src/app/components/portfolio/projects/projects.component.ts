import { Component, ChangeDetectionStrategy } from "@angular/core";
import { DataService } from "../../../services/data/data.service";
import { Project } from "../../../../models/project.model";

@Component({
    selector: "app-projects",
    templateUrl: "./projects.component.html",
    styleUrl: "./projects.component.scss",
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false,
})
export class ProjectsComponent {
    projects: Project[];

    constructor(private dataService: DataService) {
        this.projects = this.dataService.projects;
    }
}
