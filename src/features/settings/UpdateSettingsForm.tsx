import { useEffect, useState, type FocusEvent } from 'react';

import { usePermissions } from '@/features/authentication/useRole';
import type { Settings } from '@/types';
import { Form } from '@/ui/form/Form';
import FormRow from '@/ui/form/FormRow';
import FormSkeleton from '@/ui/form/FormSkeleton';
import { Input } from '@/ui/form/Input';
import { useSettings } from './useSettings';
import { useUpdateSetting } from './useUpdateSetting';

type SettingField =
  | 'minBookingLength'
  | 'maxBookingLength'
  | 'maxGuestsPerBooking'
  | 'breakfastPrice';

export default function UpdateSettingsForm() {
  // Last saved values, to skip requests when nothing changed
  const [prevSettings, setPrevSettings] = useState<Partial<Settings>>({});

  const { isLoading, settings } = useSettings();
  const {
    minBookingLength,
    maxBookingLength,
    maxGuestsPerBooking,
    breakfastPrice,
  } = settings || {};
  const { isUpdating, updateSetting } = useUpdateSetting();

  const { can } = usePermissions();

  // Only owners may change hotel settings; everyone else sees the values
  const canEdit = can('manageSettings');

  useEffect(() => setPrevSettings(settings ?? {}), [settings]);

  function handleUpdate(e: FocusEvent<HTMLInputElement>, field: SettingField) {
    const value = +e.target.value;
    if (!value) return;

    const prevValue = prevSettings[field];

    if (value !== prevValue) {
      updateSetting({ [field]: value });
      setPrevSettings((previous) => ({ ...previous, [field]: value }));
    }
  }

  if (isLoading) return <FormSkeleton rows={4} />;

  return (
    <Form>
      {!canEdit && <p role="note">Only owners can change these settings.</p>}

      <FormRow label="Minimum nights/booking">
        <Input
          type="number"
          id="min-nights"
          placeholder="e.g. 3"
          defaultValue={minBookingLength ?? ''}
          onBlur={(e) => handleUpdate(e, 'minBookingLength')}
          disabled={isUpdating || !canEdit}
        />
      </FormRow>

      <FormRow label="Maximum nights/booking">
        <Input
          type="number"
          id="max-nights"
          placeholder="e.g. 90"
          defaultValue={maxBookingLength ?? ''}
          onBlur={(e) => handleUpdate(e, 'maxBookingLength')}
          disabled={isUpdating || !canEdit}
        />
      </FormRow>

      <FormRow label="Maximum guests/booking">
        <Input
          type="number"
          id="max-guests"
          placeholder="e.g. 8"
          defaultValue={maxGuestsPerBooking ?? ''}
          onBlur={(e) => handleUpdate(e, 'maxGuestsPerBooking')}
          disabled={isUpdating || !canEdit}
        />
      </FormRow>

      <FormRow label="Breakfast price">
        <Input
          type="number"
          id="breakfast-price"
          placeholder="e.g. 15"
          defaultValue={breakfastPrice ?? ''}
          onBlur={(e) => handleUpdate(e, 'breakfastPrice')}
          disabled={isUpdating || !canEdit}
        />
      </FormRow>
    </Form>
  );
}
