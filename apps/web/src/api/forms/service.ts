import { apiClient, DEFAULT_ORG_ID } from '../common';
import type {
  ApiResponse,
  FormFieldSetting,
  FormSetting,
  SaveFormSettingsDTO,
} from '@kitameraki/shared';

export const formSettingApi = {
  async getFormSettings(
    organizationId: string = DEFAULT_ORG_ID,
    signal?: AbortSignal
  ): Promise<FormSetting> {
    const response = await apiClient.get<ApiResponse<FormSetting>>(
      '/form-settings',
      {
        params: { organizationId },
        signal,
      }
    );
    return response.data.data;
  },

  async saveFormSettings(
    fields: FormFieldSetting[],
    organizationId: string = DEFAULT_ORG_ID
  ): Promise<FormSetting> {
    const payload: SaveFormSettingsDTO = {
      organizationId,
      fields,
    };
    const response = await apiClient.post<ApiResponse<FormSetting>>(
      '/form-settings',
      payload
    );
    return response.data.data;
  },
};
