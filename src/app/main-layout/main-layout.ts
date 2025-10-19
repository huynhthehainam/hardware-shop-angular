import { Component } from '@angular/core';

import { RouterOutlet } from '@angular/router';
import { AppSidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-main-layout',
  imports: [AppSidebar, RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss'
})
export class MainLayout {

}
