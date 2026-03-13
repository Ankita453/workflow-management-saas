# OpsPulse - Operations Management SaaS Dashboard

A comprehensive multi-tenant B2B SaaS platform for managing internal processes, approval workflows, tool usage, and operational insights from a single interface.

## Project Overview

OpsPulse provides enterprise organizations with:

- **Authentication & Multi-Tenancy** - Secure login, signup, and multi-organization support
- **RBAC (Role-Based Access Control)** - Four user roles with granular permissions
- **Process Management** - Create and manage business processes with SLA tracking
- **Workflow Builder** - Visual workflow designer with multi-step approvals
- **Request & Approvals** - Track approval requests with timeline and comments
- **Tool Registry** - Manage internal tools with usage insights and process tagging
- **Analytics & Insights** - Operational KPIs, trends, and performance metrics
- **Notifications & Activity** - Real-time notifications and activity feed
- **Settings & Preferences** - User and organization configuration

## Technology Stack

- **Frontend**: React 19 with Next.js 16 (App Router)
- **Styling**: Tailwind CSS with custom dark theme
- **UI Components**: shadcn/ui with Lucide React icons
- **Data Visualization**: Recharts for charts and graphs
- **State Management**: React Context API + hooks
- **Date Formatting**: date-fns

## Project Structure

```
/app
  /auth
    /login - Login page
    /signup - Signup page
    /reset-password - Password recovery
  /dashboard - Main dashboard with KPIs
  /processes - Process management
  /workflows - Workflow builder
  /requests - Request tracking and approvals
  /tools - Tool registry
  /analytics - Analytics and insights
  /notifications - Notification center
  /settings - Settings and preferences
  dashboard-layout.tsx - Main app layout
  layout.tsx - Root layout with providers
  page.tsx - Root redirect page
  providers.tsx - Context providers

/components
  sidebar.tsx - Navigation sidebar
  topbar.tsx - Top navigation bar
  kpi-card.tsx - KPI metric display
  request-chart.tsx - Request status pie chart
  process-metrics.tsx - Process metrics display
  recent-activity.tsx - Activity feed
  process-card.tsx - Process listing card
  request-card.tsx - Request card component
  tool-card.tsx - Tool registry card

/lib
  auth-context.tsx - Authentication context
  types.ts - TypeScript type definitions
  mock-data.ts - Mock data for demo
  rbac.ts - Role-based access control
  utils.ts - Utility functions

/app/globals.css - Global styles and theme
```

## User Roles & Permissions

### Admin
Full access to all features including:
- Create, read, update, delete processes
- Create, read, update workflows
- Approve all requests
- Manage tools and users
- Access analytics and settings

### Manager
Can manage team-level items:
- View processes and workflows
- Create and approve requests
- Access analytics
- View tools

### Approver
Can review and approve:
- View processes
- Approve requests in their workflow steps
- Access limited analytics

### User
Basic access:
- View processes
- Create requests
- View tools

## Demo Credentials

Use any of these to test:

**Email**: alex.johnson@acme.com  
**Password**: (any password works in demo mode)

**Available Organizations**:
- Acme Corp
- Tech Innovations

## Key Features

### 1. Authentication System
- Mock authentication (for demo purposes)
- Protected routes
- Session management with context
- Password recovery flow

### 2. Dashboard
- Real-time KPI cards with trends
- Request status distribution pie chart
- Process metrics with completion rates
- Recent activity feed
- Quick summary statistics

### 3. Process Management
- Create and view business processes
- Define SLA targets
- Assign process owners
- Link to workflows

### 4. Workflow Builder
- Visual workflow step designer
- Role-based step assignments
- Approval routing
- Step conditions support

### 5. Request & Approvals
- Create approval requests
- Multi-step approval workflow
- Progress tracking with timelines
- Comment support
- Status filters

### 6. Tool Registry
- Tool categorization
- Usage tracking and metrics
- Process linking
- Owner assignment

### 7. Analytics
- Monthly request trends
- Processing time metrics vs SLA
- Approver performance metrics
- Role-based approval statistics

### 8. Notifications
- Real-time notification center
- Mark as read/unread
- Filter by notification type
- Delete notifications

### 9. Settings
- Profile management
- Organization settings
- Notification preferences
- Security (password change)

## Styling & Theme

The application uses a dark enterprise theme with:

**Color Palette**:
- Primary: Blue (#3b82f6)
- Background: Dark slate (#0f1419)
- Cards: Deep slate (#0a0f1a)
- Text: Light gray (#f2f2f2)
- Accents: Green, Amber, Red for status indicators

**Typography**:
- Headings: Geist font (default)
- Body: Geist font (default)
- Monospace: Geist Mono

## Getting Started

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open http://localhost:3000 in your browser

### Development

The project uses:
- **Hot module reloading** for fast development
- **TypeScript** for type safety
- **ESLint** for code quality
- **Tailwind CSS** for styling

## Customization

### Adding New Processes

Edit `/lib/mock-data.ts` and add to `mockProcesses`:

```typescript
{
  id: 'proc-4',
  organizationId: 'org-1',
  name: 'Your Process',
  description: 'Process description',
  owner: mockUsers[1],
  sla: 24,
  workflow: { /* workflow config */ },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}
```

### Changing Theme Colors

Edit `/app/globals.css` in the `:root` section to customize:
- `--primary` - Main brand color
- `--background` - App background
- `--foreground` - Text color
- `--border` - Border color
- `--card` - Card background

### Adding New Roles

Edit `/lib/rbac.ts` and `/lib/types.ts` to:
1. Add role to `UserRole` type
2. Define permissions in `ROLE_PERMISSIONS`
3. Update UI accordingly

## Performance Optimization

- Uses React 19 with optimized rendering
- Implements code splitting via dynamic imports
- Tailwind CSS for optimized styling
- Recharts for efficient charting
- Next.js image optimization ready

## Accessibility

- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly
- Color contrast compliance

## Future Enhancements

- Backend API integration
- Real database (PostgreSQL/MongoDB)
- Advanced workflow conditions
- Email notifications
- Audit logging
- Two-factor authentication
- SSO integration
- Advanced analytics and reporting
- Bulk operations
- Mobile app

## Deployment

### To Vercel

1. Push code to GitHub
2. Connect repository in Vercel dashboard
3. Set environment variables
4. Deploy

### Environment Variables

For production, add:
- `NEXT_PUBLIC_API_URL` - Backend API URL
- `DATABASE_URL` - Database connection string
- `JWT_SECRET` - Authentication token secret

## Support & Documentation

For issues or questions:
1. Check the code comments
2. Review mock data structure
3. Check component props
4. Review type definitions in `/lib/types.ts`

## License

Built with v0.app - Vercel's AI-powered code generation platform.

---

**Last Updated**: February 2025  
**Version**: 1.0.0 (Demo)
