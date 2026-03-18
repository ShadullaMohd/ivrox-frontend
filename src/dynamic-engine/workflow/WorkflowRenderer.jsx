import React, { useEffect, useState } from 'react';
import { workflowService } from '../../core/services/workflowService';
import Button from '../../shared/components/Button';
import Loader from '../../shared/components/Loader';

export default function WorkflowRenderer({ processId, recordId }) {
  const [workflow, setWorkflow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!processId || !recordId) return;
    
    setLoading(true);
    workflowService.getWorkflow(processId, recordId)
      .then(res => setWorkflow(res))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [processId, recordId]);

  const handleTransition = async (transitionId) => {
    setProcessing(true);
    try {
      await workflowService.transitionState(processId, recordId, transitionId);
      // Reload workflow state
      const updated = await workflowService.getWorkflow(processId, recordId);
      setWorkflow(updated);
    } catch (err) {
      console.error(err);
    } finally {
      setProcessing(false);
    }
  };

  if (!processId || !recordId) return null;
  if (loading) return <Loader text="Loading workflow engine..." />;
  if (!workflow) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 mt-6">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">Current State</h4>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-blue-50 text-blue-700 capitalize">
            {workflow.currentState}
          </span>
        </div>
        <div className="flex gap-3">
          {workflow.availableTransitions?.map((transition) => (
            <Button
              key={transition.id}
              variant={transition.color === 'red' ? 'danger' : transition.color === 'green' ? 'primary' : 'outline'}
              size="sm"
              isLoading={processing}
              onClick={() => handleTransition(transition.id)}
            >
              {transition.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
