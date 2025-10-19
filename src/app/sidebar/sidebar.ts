import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavContainer, MatSidenavModule } from '@angular/material/sidenav'; // Only this import is needed
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
interface SidebarChild {
  label: string;
  icon: string;
  route: string;
}

interface SidebarItem {
  label: string;
  icon: string;
  route?: string;
  children?: SidebarChild[];
}
@Component({
  selector: 'app-sidebar',
  imports: [
    MatSidenavModule,
    MatIconModule,
    MatListModule,
    MatButtonModule,
    MatExpansionModule,
    RouterLink,
    MatToolbarModule,
    CommonModule,
    RouterLinkActive,
  ],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss']
})
export class AppSidebar {
  constructor(private router: Router) { }
  // Controls whether sidebar is open or collapsed
  isSidebarOpen = true;

  // Example page title (can be updated based on route)
  pageTitle = 'My Application';

  // Sidebar menu items
  sidebarItems: SidebarItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    {
      label: 'Management',
      icon: 'settings',
      children: [
        { label: 'Users', icon: 'person', route: '/users' },
        { label: 'Roles', icon: 'security', route: '/sample' }
      ]
    },
    { label: 'Sample', icon: 'bar_chart', route: '/not-sample' }
  ];

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  isParentActive(item: any): boolean {
    if (!item.children) return false;
    return item.children.some((child: any) =>
      this.router.isActive(child.route, { paths: 'subset', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' })
    );
  }
}
