import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { metadataService } from '../../core/services/metadataService';
import { 
  setCurrentModuleConfig, 
  setRecords, 
  addRecord, 
  clearModuleData 
} from '../../store/slices/metadataSlice';
import { setLoading, setError } from '../../store/slices/uiSlice';

import DynamicTable from '../../dynamic-engine/table/DynamicTable';
import DynamicForm from '../../dynamic-engine/form/DynamicForm';
import Button from '../../shared/components/Button';
import Loader from '../../shared/components/Loader';
import WorkflowRenderer from '../../dynamic-engine/workflow/WorkflowRenderer';
import { Plus } from 'lucide-react';

export default function DynamicModulePage() {
  const { moduleId } = useParams();
  const dispatch = useDispatch();
  
  const { currentModuleConfig, currentRecords } = useSelector(state => state.metadata);
  const { isLoading, error } = useSelector(state => state.ui);
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);

  useEffect(() => {
    if (!moduleId) return;
    
    dispatch(clearModuleData());
    dispatch(setLoading(true));
    dispatch(setError(null));
    setShowAddForm(false);
    setSelectedRecord(null);

    Promise.all([
      metadataService.getFormConfig(moduleId),
      metadataService.getTableConfig(moduleId),
      metadataService.getRecords(moduleId)
    ])
    .then(([formConf, tableConf, records]) => {
      dispatch(setCurrentModuleConfig({ form: formConf, table: tableConf }));
      dispatch(setRecords(records));
    })
    .catch(err => dispatch(setError(err.message || 'Failed to initialize module')))
    .finally(() => dispatch(setLoading(false)));
    
  }, [moduleId, dispatch]);

  const handleAddSubmit = async (formData) => {
    try {
      const newRecord = await metadataService.createRecord(moduleId, formData);
      dispatch(addRecord(newRecord));
      setShowAddForm(false);
    } catch (err) {
      console.error(err);
    }
  };

  if (isLoading && !currentModuleConfig) return <Loader text="Recompiling UI definitions..." />;
  if (error) return <div className="text-red-500 bg-red-50 p-4 rounded-md">{error}</div>;
  if (!currentModuleConfig) return null;

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900 capitalize pb-1">{moduleId}</h1>
          <p className="mt-1 text-sm text-gray-500">
            Dynamically loaded schema mapping from metadata registry.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          {!showAddForm && !selectedRecord && (
            <Button variant="primary" onClick={() => setShowAddForm(true)} className="flex items-center gap-2">
              <Plus size={16} /> Add Record
            </Button>
          )}
          {(showAddForm || selectedRecord) && (
            <Button variant="outline" onClick={() => { setShowAddForm(false); setSelectedRecord(null); }}>
              Back to List
            </Button>
          )}
        </div>
      </div>

      {showAddForm && (
        <DynamicForm
          title={`Create ${moduleId}`}
          fields={currentModuleConfig.form?.fields || []}
          onSubmit={handleAddSubmit}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      {selectedRecord && !showAddForm && (
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Record View: {selectedRecord.id}</h3>
          
          {/* Optionally show an update form here similar to DynamicForm but populated */}
          
          {/* Render Any Attached Workflows Dynamically */}
          <WorkflowRenderer processId={`${moduleId}_workflow`} recordId={selectedRecord.id} />
        </div>
      )}

      {!showAddForm && !selectedRecord && (
        <div className="relative">
          {isLoading && (
             <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-10 flex items-center justify-center">
               <Loader />
             </div>
          )}
          <DynamicTable
            columns={currentModuleConfig.table?.columns || []}
            data={currentRecords}
            onEdit={(row) => setSelectedRecord(row)}
            onDelete={(row) => console.log('Delete requested for', row)}
          />
        </div>
      )}
    </div>
  );
}
