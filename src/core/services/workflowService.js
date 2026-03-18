import api from '../api/axiosInstance';

const MOCK_WORKFLOWS = {
  order_processing: {
    currentState: 'pending',
    availableTransitions: [
      { id: 'approve', label: 'Approve Order', targetState: 'approved', color: 'green' },
      { id: 'reject', label: 'Reject Order', targetState: 'rejected', color: 'red' }
    ]
  }
};

export const workflowService = {
  getWorkflow: async (processId, recordId) => {
    // return (await api.get(`/workflow/${processId}/${recordId}`)).data;
    return new Promise(resolve => setTimeout(() => resolve(MOCK_WORKFLOWS[processId] || MOCK_WORKFLOWS.order_processing), 400));
  },
  
  transitionState: async (processId, recordId, transitionId) => {
    // return (await api.post(`/workflow/${processId}/${recordId}/transition`, { transitionId })).data;
    return new Promise(resolve => setTimeout(() => {
      resolve({ success: true, newState: 'Transitioned Successfully' });
    }, 500));
  }
};
