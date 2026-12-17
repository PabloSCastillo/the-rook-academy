import { useSearchParams } from 'react-router-dom';
import { isCourseFamilyId, type CourseFamilyId } from '../data/courses';

const PARAM = 'familia';

/** Familia de cursos seleccionada, guardada en la URL (?familia=...) para poder compartirla. */
export const useCourseFamilyFilter = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const raw = searchParams.get(PARAM);
    const selected: CourseFamilyId | null = isCourseFamilyId(raw) ? raw : null;

    const select = (family: CourseFamilyId | null) => {
        setSearchParams(
            (prev) => {
                const next = new URLSearchParams(prev);
                if (family) next.set(PARAM, family);
                else next.delete(PARAM);
                return next;
            },
            { replace: true, preventScrollReset: true },
        );
    };

    return { selected, select };
};
