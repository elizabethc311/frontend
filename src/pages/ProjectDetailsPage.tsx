/*import { useState, useEffect } from "react";

function useLocalStorage(key: string, initialValue: any) {
const [storedValue, setStoredValue] = useState(() => {
try {
const value = localStorage.getItem(key);
if (value) return JSON.parse(value);
else return initialValue;
} catch (error) {
console.error(error);
return initialValue;
}
});

useEffect(() => {
try {
localStorage.setItem(key, JSON.stringify(storedValue));
} catch (error) {
console.error(error);
}
}, [storedValue, key]);

return [storedValue, setStoredValue];
}

*/
import { useParams } from "react-router-dom";

export default function ProjectDetailsPage() {
const { projectId } = useParams<{ projectId: string }>();
return <div>Project Details Page: {projectId}</div>;
}