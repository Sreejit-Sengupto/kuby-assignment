import AppSidebar from '@/components/application/dashboard/app-sidebar';
import { ReactNode } from 'react'

const Dashboard = ({ children }: { children: ReactNode }) => {
    return <AppSidebar>{children}</AppSidebar>;
}

export default Dashboard