import { useAppToast } from "@/hooks"
import { useFormSettings } from "@/api/forms";
import type { FieldType, FormFieldSetting } from "@kitameraki/shared";
import { FIELD_TYPE_METADATA, slugifyFieldKey } from "@/types"
import { KeyboardSensor, PointerSensor, pointerWithin, rectIntersection, useSensor, useSensors, type CollisionDetection, type DragEndEvent, type DragStartEvent } from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useCallback, useState } from "react";

const createNewField = (
    type: FieldType,
    currentFields: FormFieldSetting[]
): FormFieldSetting => {
    const meta = FIELD_TYPE_METADATA[type];
    const randomSuffix = `${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`;
    const newId = `field_${randomSuffix}`;
    const newCount = currentFields.length;
    const initialLabel = `${meta.defaultLabel} ${newCount + 1}`;
    return {
        id: newId,
        key: `${slugifyFieldKey(meta.defaultLabel)}_${randomSuffix}`,
        label: initialLabel,
        type,
        row: Math.floor(newCount / 2),
        column: ((newCount % 2) + 1) as 1 | 2,
        required: false,
    }
}

export const useFormBuilder = () => {
    const {
        formSettings,
        isLoading,
        refetch,
        saveFormSettings,
        isSaving
    } = useFormSettings();
    const { showSuccess } = useAppToast();

    const [draftFields, setDraftFields] = useState<FormFieldSetting[] | null>(null);
    const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);
    const [activePaletteType, setActivePaletteType] = useState<FieldType | null>(null);
    const [activeCanvasField, setActiveCanvasField] = useState<FormFieldSetting | null>(null);

    const fields = draftFields ?? formSettings;

    const setFields = useCallback(
        (updater: (prev: FormFieldSetting[]) => FormFieldSetting[]) => {
            setDraftFields((prev) => updater(prev ?? formSettings));
        },
        [formSettings]
    );

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const collisionDetection: CollisionDetection = useCallback((args) => {
        const pointerCollisions = pointerWithin(args);
        if (pointerCollisions.length > 0) {
            return pointerCollisions;
        }
        return rectIntersection(args);
    }, []);

    const handleAddField = useCallback(
        (type: FieldType) => {
            setFields((prev) => {
                const newField = createNewField(type, prev);
                setSelectedFieldId(newField.id);
                return [...prev, newField];
            });
        },
        [setFields]
    );

    const handleUpdateField = useCallback((updated: FormFieldSetting) => {
        setFields((prev) =>
            prev.map((f) => (f.id === updated.id ? updated : f))
        );
    }, [setFields]);

    const handleDeleteField = useCallback((fieldId: string) => {
        setFields((prev) => {
            const filtered = prev.filter((f) => f.id !== fieldId);
            return filtered.map((field, idx) => ({
                ...field,
                row: Math.floor(idx / 2),
                column: ((idx % 2) + 1) as 1 | 2,
            }));
        });

        setSelectedFieldId((prev) => (prev === fieldId ? null : prev));
    }, [setFields]);

    const handleDragStart = (event: DragStartEvent) => {
        const data = event.active.data.current;
        if (data?.fromPalette) {
            setActivePaletteType(data.type as FieldType);
            setActiveCanvasField(null);
        } else {
            const field = fields.find((f) => f.id === event.active.id);
            if (field) {
                setActiveCanvasField(field);
                setActivePaletteType(null);
            }
        }
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        setActivePaletteType(null);
        setActiveCanvasField(null);

        if (!over) return;

        if (active.data.current?.fromPalette) {
            const paletteType = active.data.current.type as FieldType;
            setFields((prev) => {
                const newField = createNewField(paletteType, prev);
                let updated: FormFieldSetting[];

                if (over.id === 'form-canvas-droppable') {
                    updated = [...prev, newField];
                } else {
                    const targetIndex = prev.findIndex((f) => f.id === over.id);
                    if (targetIndex !== -1) {
                        updated = [...prev];
                        updated.splice(targetIndex, 0, newField);
                    } else {
                        updated = [...prev, newField];
                    }
                }

                const normalized = updated.map((field, idx) => ({
                    ...field,
                    row: Math.floor(idx / 2),
                    column: ((idx % 2) + 1) as 1 | 2,
                }));

                setSelectedFieldId(newField.id);
                return normalized;
            });
            return;
        }

        if (active.id !== over.id) {
            setFields((prev) => {
                const oldIndex = prev.findIndex((f) => f.id === active.id);
                const newIndex = prev.findIndex((f) => f.id === over.id);

                if (oldIndex === -1 || newIndex === -1) return prev;

                const reordered = arrayMove(prev, oldIndex, newIndex);
                return reordered.map((field, idx) => ({
                    ...field,
                    row: Math.floor(idx / 2),
                    column: ((idx % 2) + 1) as 1 | 2,
                }));
            });
        }
    };

    const handleSave = async () => {
        await saveFormSettings(fields);
        setDraftFields(null);
    };

    const handleReset = async () => {
        await refetch();
        setDraftFields(null);
        setSelectedFieldId(null);
        showSuccess('Pengaturan Direset', 'Konfigurasi dikembalikan ke versi tersimpan.');
    };

    const selectedField =
        fields.find((f) => f.id === selectedFieldId) || null;

    return {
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
    };
}