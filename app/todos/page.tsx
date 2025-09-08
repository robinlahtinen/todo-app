"use client";
import {useRouter} from 'next/navigation';
import {useEffect, useMemo, useState} from 'react';

type Todo = {
    id: number;
    title: string;
    completed: boolean;
    createdAt: string;
    updatedAt: string;
};

export default function TodosPage() {
    const router = useRouter();
    const [todos, setTodos] = useState<Todo[]>([]);
    const [title, setTitle] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [meEmail, setMeEmail] = useState<string | null>(null);

    async function fetchMe() {
        const res = await fetch('/api/auth/me', {credentials: 'include'});
        if (res.ok) {
            const data = await res.json();
            setMeEmail(data.user?.email ?? null);
            return true;
        }
        return false;
    }

    async function fetchTodos() {
        const res = await fetch('/api/todos', {credentials: 'include'});
        if (!res.ok) throw new Error('Failed to load todos');
        const data = await res.json();
        setTodos(data.todos as Todo[]);
    }

    useEffect(() => {
        (async () => {
            setLoading(true);
            setError(null);
            const authed = await fetchMe();
            if (!authed) {
                router.replace('/login');
                return;
            }
            try {
                await fetchTodos();
            } catch (e: unknown) {
                const msg = e instanceof Error ? e.message : 'Failed loading';
                setError(msg);
            } finally {
                setLoading(false);
            }
        })();
    }, [router]);

    async function addTodo(e: React.FormEvent) {
        e.preventDefault();
        if (!title.trim()) return;
        const res = await fetch('/api/todos', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            credentials: 'include',
            body: JSON.stringify({title: title.trim()}),
        });
        if (res.ok) {
            const data = await res.json();
            setTodos((prev) => [data.todo as Todo, ...prev]);
            setTitle('');
        } else {
            const data = await res.json().catch(() => ({}));
            alert(data.error || 'Failed to add todo');
        }
    }

    async function toggleTodo(id: number, completed: boolean) {
        const res = await fetch(`/api/todos/${id}`, {
            method: 'PATCH',
            headers: {'Content-Type': 'application/json'},
            credentials: 'include',
            body: JSON.stringify({completed}),
        });
        if (res.ok) {
            const data = await res.json();
            setTodos((prev) => prev.map((t) => (t.id === id ? data.todo as Todo : t)));
        }
    }

    async function deleteTodo(id: number) {
        const res = await fetch(`/api/todos/${id}`, {
            method: 'DELETE',
            credentials: 'include',
        });
        if (res.ok) {
            setTodos((prev) => prev.filter((t) => t.id !== id));
        }
    }

    async function logout() {
        await fetch('/api/auth/logout', {method: 'POST', credentials: 'include'});
        router.replace('/login');
    }

    const remaining = useMemo(() => todos.filter((t) => !t.completed).length, [todos]);

    if (loading) return <div className="p-6">Loading…</div>;

    return (
        <div className="max-w-xl mx-auto p-6">
            <header className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">Todos</h1>
                <div className="flex items-center gap-3">
                    {meEmail && <span className="text-sm text-gray-600">{meEmail}</span>}
                    <button onClick={logout} className="text-sm underline">Logout</button>
                </div>
            </header>

            <form onSubmit={addTodo} className="flex gap-2 mb-4">
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="What needs to be done?"
                    className="flex-1 border rounded px-3 py-2"
                />
                <button type="submit" className="bg-black text-white rounded px-4">Add</button>
            </form>

            {error && <p className="text-red-600 text-sm mb-2">{error}</p>}

            <ul className="space-y-2">
                {todos.map((t) => (
                    <li key={t.id} className="flex items-center gap-3 border rounded px-3 py-2">
                        <input
                            aria-label={`Toggle ${t.title}`}
                            type="checkbox"
                            checked={t.completed}
                            onChange={(e) => toggleTodo(t.id, e.target.checked)}
                        />
                        <span className={`flex-1 ${t.completed ? 'line-through text-gray-500' : ''}`}>{t.title}</span>
                        <button onClick={() => deleteTodo(t.id)} className="text-sm text-red-700">Delete</button>
                    </li>
                ))}
            </ul>

            <footer className="mt-4 text-sm text-gray-600">
                {remaining} item{remaining === 1 ? '' : 's'} left
            </footer>
        </div>
    );
}
