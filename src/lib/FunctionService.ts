import { functionSpecs, type FunctionSpec } from '@/data';

export class FunctionService {
  /**
   * Fetch all available function specifications
   * In a real application, this would likely fetch from an API
   */
  static async fetchAvailable(): Promise<FunctionSpec[]> {
    // Simulate async operation (in real app, this would be an API call)
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(functionSpecs);
      }, 0);
    });
  }

  /**
   * Get function spec by ID
   */
  static async getById(id: string): Promise<FunctionSpec | undefined> {
    const specs = await this.fetchAvailable();
    return specs.find(spec => spec.id === id);
  }

  /**
   * Get function spec by internal ID
   */
  static async getByInternalId(internalId: string): Promise<FunctionSpec | undefined> {
    const specs = await this.fetchAvailable();
    return specs.find(spec => spec.function_internal_id === internalId);
  }
} 