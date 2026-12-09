import {
  Title3,
  Text,
  Spinner,
  Button,
  Badge,
} from '@fluentui/react-components';
import {
  ChevronLeft20Regular,
  TextFont20Regular,
  CalendarLtr20Regular,
  Clock20Regular,
  Mail20Regular,
} from '@fluentui/react-icons';
import { DndContext, DragOverlay } from '@dnd-kit/core';
import { Palette, FormCanvas, PropertiesPanel } from '@/components/settings';
import { useFormBuilder } from '@/hooks';
import type { FieldType } from '@kitameraki/shared';
import { FIELD_TYPE_METADATA } from '@/types';
import { useFormSettingsViewStyle } from './FormSettingsView.style';

interface FormSettingsViewProps {
  onNavigateToTasks?: () => void;
}

export const FormSettingsView = ({ onNavigateToTasks }: FormSettingsViewProps) => {
  const styles = useFormSettingsViewStyle();

  const {
    fields,
    selectedField,
    selectedFieldId,
    setSelectedFieldId,
    isLoading,
    isSaving,
    activePaletteType,
    activeCanvasField,
    sensors,
    collisionDetection,
    handleAddField,
    handleUpdateField,
    handleDeleteField,
    handleDragStart,
    handleDragEnd,
    handleSave,
    handleReset,
  } = useFormBuilder();

  const renderPaletteIcon = (type: FieldType) => {
    switch (type) {
      case 'text':
        return <TextFont20Regular />;
      case 'date':
        return <CalendarLtr20Regular />;
      case 'datetime':
        return <Clock20Regular />;
      case 'email':
        return <Mail20Regular />;
    }
  };

  return (
    <div className={styles.container}>
      <main className={styles.content}>
        <div className={styles.headerSection}>
          <div className={styles.titleGroup}>
            <Title3>Pengaturan Formulir Tugas</Title3>
            <Text size={300} className={styles.subtitle}>
              Desain kolom formulir kustom menggunakan drag-and-drop. Pengaturan ini akan otomatis berlaku pada formulir pembuatan tugas dan tabel.
            </Text>
          </div>

          {onNavigateToTasks && (
            <Button
              appearance="subtle"
              icon={<ChevronLeft20Regular />}
              onClick={onNavigateToTasks}
            >
              Kembali ke Daftar Tugas
            </Button>
          )}
        </div>

        {isLoading ? (
          <div className={styles.loadingContainer}>
            <Spinner
              size="large"
              label="Memuat konfigurasi formulir dari Azure Cosmos DB..."
            />
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={collisionDetection}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <div className={styles.builderLayout}>
              <Palette onAddField={handleAddField} />

              <FormCanvas
                fields={fields}
                selectedFieldId={selectedFieldId}
                isSaving={isSaving}
                onSelectField={setSelectedFieldId}
                onDeleteField={handleDeleteField}
                onSave={handleSave}
                onReset={handleReset}
              />

              <PropertiesPanel
                selectedField={selectedField}
                onUpdateField={handleUpdateField}
                onDeleteField={handleDeleteField}
                onDeselect={() => setSelectedFieldId(null)}
              />
            </div>

            <DragOverlay dropAnimation={null}>
              {activePaletteType && (
                <div className={styles.dragOverlayCard}>
                  {renderPaletteIcon(activePaletteType)}
                  <Text weight="semibold" size={300}>
                    {FIELD_TYPE_METADATA[activePaletteType].label}
                  </Text>
                </div>
              )}
              {activeCanvasField && (
                <div className={styles.dragOverlayCanvasCard}>
                  <Text weight="semibold" size={300}>
                    {activeCanvasField.label}
                  </Text>
                  <Badge appearance="tint" color="subtle" size="small">
                    {FIELD_TYPE_METADATA[activeCanvasField.type]?.label}
                  </Badge>
                </div>
              )}
            </DragOverlay>
          </DndContext>
        )}
      </main>
    </div>
  );
};
