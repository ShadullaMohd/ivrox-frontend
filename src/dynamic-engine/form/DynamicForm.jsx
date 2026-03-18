import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import DynamicField from './DynamicField';
import Button from '../../shared/components/Button';

export default function DynamicForm({ fields, onSubmit, initialValues = {}, onCancel, title }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: initialValues
  });

  useEffect(() => {
    reset(initialValues);
  }, [initialValues, reset]);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-surface-200 overflow-hidden animate-slide-up bg-opacity-95 backdrop-blur-3xl">
      <div className="px-8 py-6 border-b border-surface-100 bg-gradient-to-r from-surface-50 to-white">
        <h3 className="text-xl font-bold text-surface-900 font-outfit">{title || 'Dynamic Form'}</h3>
        <p className="text-sm text-surface-500 mt-1">Please fill in the required details precisely.</p>
      </div>
      
      <div className="px-8 py-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 gap-y-8 gap-x-6 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.name} className={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
                <DynamicField field={field} register={register} errors={errors} />
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-4 border-t border-surface-100 pt-6 mt-8">
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
            <Button type="submit" variant="primary" className="px-8 shadow-md hover:shadow-lg">
              Save Record
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
