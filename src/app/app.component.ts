import { Component, OnInit } from "@angular/core";
import { DATA } from './data/customers';

@Component({
    selector: "app-root",
    styleUrls: ["./app.component.scss"],
    templateUrl: "./app.component.html"
})
export class AppComponent implements OnInit {
    public data: any[];

    constructor() {}

    public ngOnInit() {
        this.data = DATA;
    }
}
