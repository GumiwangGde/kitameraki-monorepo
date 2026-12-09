import { useState } from 'react';
import { FluentProvider, webLightTheme, Toaster } from '@fluentui/react-components';
import { AppLayout } from '@/components';
import { TaskListView, FormSettingsView, LoginView, UsersView } from '@/views';
import { TOASTER_ID, useHashNavigation } from '@/hooks';
import { AuthenticatedTemplate, UnauthenticatedTemplate } from '@azure/msal-react';

export const App = () => {
  const { activeTab, navigateTo } = useHashNavigation();
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);

  const handleOpenAddTask = () => {
    if (activeTab !== 'tasks') {
      navigateTo('tasks');
    }
    setIsCreateTaskOpen(true);
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'tasks': 
        return (
          <TaskListView 
            isCreateTaskOpen={isCreateTaskOpen}
            onCloseCreateTask={() => setIsCreateTaskOpen(false)}
          />
        )
      case 'users': 
        return (
          <UsersView />
        )
      case 'settings':
        return (
          <FormSettingsView onNavigateToTasks={() => navigateTo('tasks')} />
        )
      default: 
        return null
    }
  }

  return (
    <FluentProvider theme={webLightTheme}>
      <UnauthenticatedTemplate>
        <LoginView />
      </UnauthenticatedTemplate>

      <AuthenticatedTemplate>
        <Toaster toasterId={TOASTER_ID} position="top-end" />
        <AppLayout
          activeTab={activeTab}
          onTabChange={navigateTo}
          onAddTask={handleOpenAddTask}
        >
          {renderContent()}
        </AppLayout>
      </AuthenticatedTemplate>
    </FluentProvider>
  );

};

export default App;
