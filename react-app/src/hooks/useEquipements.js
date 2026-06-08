import { useEffect, useState } from 'react';
import { getEquipements } from '../services/equipementService';

export function useEquipements(params = {}) {
  const [equipements, setEquipements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEquipements(params)
      .then(({ data }) => setEquipements(data.data || data))
      .finally(() => setLoading(false));
  }, [JSON.stringify(params)]);

  return { equipements, loading };
}
