import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { errMsg } from '../services/api';

// const { data, loading, reload, pagination } = useFetch(() => api.get('/x'), [deps])
export default function useFetch(fn, deps = []) {
  const [data, setData] = useState(null);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fn();
      setData(res.data.data);
      setPagination(res.data.pagination || null);
    } catch (e) {
      setError(errMsg(e));
      toast.error(errMsg(e));
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => { load(); }, [load]);
  return { data, loading, error, reload: load, pagination };
}
