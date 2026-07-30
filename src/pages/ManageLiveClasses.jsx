import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiX, FiEdit, FiTrash2, FiCopy, FiExternalLink } from "react-icons/fi";
// import toast from "react-hot-toast";
import Button from "../components/Button";
import Input from "../components/Input";
import { getClasses, createClass, updateClass, deleteClass, getTutors, getSubjects } from "../api/liveClassApi";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
};

const Select = ({ id, label, children, ...props }) => (
    <div className="relative">
        <select
            id={id}
            className="peer w-full px-4 py-3 bg-glass-white/10 text-text-primary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 appearance-none"
            {...props}
        >
            {children}
        </select>
        <label
            htmlFor={id}
            className="absolute left-4 -top-2.5 px-1 bg-theme-bg text-sm text-text-secondary"
        >
            {label}
        </label>
    </div>
);

function ManageLiveClasses() {
    const [classes, setClasses] = useState([]);
    const [tutors, setTutors] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showPanel, setShowPanel] = useState(false);
    const [editingClass, setEditingClass] = useState(null);

    const initialFormState = { subject: "", tutor: "", date: "", startTime: "", endTime: "", meetLink: "" };
    const [formData, setFormData] = useState(initialFormState);

    const loadData = useCallback(async () => {
        try {
            setLoading(true);
            const [classesRes, tutorsRes, subjectsRes] = await Promise.all([
                getClasses(),
                getTutors(),
                getSubjects(),
            ]);
            setClasses(classesRes);
            setTutors(tutorsRes);
            setSubjects(subjectsRes);
        } catch (err) {
            toast.error("Failed to load data. Please refresh the page.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleOpenPanel = (classItem = null) => {
        setEditingClass(classItem);
        if (classItem) {
            setFormData({
                ...classItem,
                date: classItem.date ? new Date(classItem.date).toISOString().split('T')[0] : '',
                subject: classItem.subject._id,
                tutor: classItem.tutor._id,
            });
        } else {
            setFormData(initialFormState);
        }
        setShowPanel(true);
    };

    const handleClosePanel = () => {
        setShowPanel(false);
        setEditingClass(null);
        setFormData(initialFormState);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const promise = new Promise(async (resolve, reject) => {
            try {
                if (!formData.subject || !formData.tutor || !formData.date || !formData.startTime || !formData.endTime) {
                    return reject(new Error("Please fill all required fields."));
                }

                if (editingClass) {
                    await updateClass(editingClass._id, formData);
                } else {
                    await createClass(formData);
                }
                await loadData();
                resolve();
            } catch (err) {
                const errorMessage = err.response?.data?.message || `Failed to ${editingClass ? 'update' : 'create'} class.`;
                reject(new Error(errorMessage));
            }
        });

        toast.promise(promise, {
            loading: `${editingClass ? 'Updating' : 'Creating'} class...`,
            success: () => {
                handleClosePanel();
                return `Class ${editingClass ? 'updated' : 'created'} successfully!`;
            },
            error: (err) => err.message,
        });
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this class?")) {
            const promise = new Promise(async (resolve, reject) => {
                try {
                    await deleteClass(id);
                    await loadData();
                    resolve();
                } catch (err) {
                    const errorMessage = err.response?.data?.message || 'Failed to delete class.';
                    reject(new Error(errorMessage));
                }
            });

            toast.promise(promise, {
                loading: 'Deleting class...',
                success: 'Class deleted!',
                error: (err) => err.message,
            });
        }
    };

    const handleCopyLink = (link) => {
        navigator.clipboard.writeText(link);
        toast.success("Meet link copied to clipboard!");
    };

    return (
        <motion.div initial="hidden" animate="visible" variants={containerVariants} className="flex-1 p-6 lg:p-10">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-4xl font-bold text-text-primary">Manage Live Classes</h1>
                    <p className="text-text-secondary mt-1">Create, update, and manage all scheduled classes.</p>
                </div>
                <Button variant="primary" onClick={() => handleOpenPanel()}>
                    <FiPlus className="mr-2" /> Add New Class
                </Button>
            </div>

            <motion.div variants={itemVariants} className="bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border shadow-glass overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-text-secondary">
                        <thead className="text-xs text-text-primary uppercase bg-glass-white/5">
                            <tr>
                                {["Subject", "Tutor", "Date & Time", "Status", "Meet Link", "Actions"].map(h => (
                                    <th key={h} scope="col" className="px-6 py-3">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="6" className="text-center p-8 text-text-secondary">Loading classes...</td></tr>
                            ) : classes.length > 0 ? (
                                classes.map((c) => (
                                    <tr key={c._id} className="border-b border-border hover:bg-glass-white/5 transition-colors">
                                        <td className="px-6 py-4 font-medium text-text-primary whitespace-nowrap">{c.subject?.name || 'N/A'}</td>
                                        <td className="px-6 py-4">{c.tutor?.name || 'N/A'}</td>
                                        <td className="px-6 py-4">{new Date(c.date).toLocaleDateString()} @ {c.startTime}</td>
                                        <td className="px-6 py-4">{c.status}</td>
                                        <td className="px-6 py-4">{c.meetLink ? "Yes" : "No"}</td>
                                        <td className="px-6 py-4 flex items-center gap-2">
                                            <Button size="sm" variant="icon" onClick={() => handleOpenPanel(c)}><FiEdit /></Button>
                                            <Button size="sm" variant="icon" onClick={() => handleDelete(c._id)} className="text-error"><FiTrash2 /></Button>
                                            {c.meetLink && (
                                                <>
                                                    <Button size="sm" variant="icon" onClick={() => handleCopyLink(c.meetLink)}><FiCopy /></Button>
                                                    <a href={c.meetLink} target="_blank" rel="noopener noreferrer">
                                                        <Button size="sm" variant="icon"><FiExternalLink /></Button>
                                                    </a>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="text-center p-16 text-text-secondary">
                                        <div className="flex flex-col items-center gap-4">
                                            <FiPlus size={48} className="opacity-30" />
                                            <h3 className="text-xl font-semibold text-text-primary">No classes created yet.</h3>
                                            <p>Click "Add New Class" to get started.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            <AnimatePresence>
                {showPanel && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={handleClosePanel}
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                            className="fixed top-0 right-0 h-full w-full max-w-md bg-background/80 backdrop-blur-xl shadow-2xl z-50 flex flex-col"
                        >
                            <div className="flex justify-between items-center p-6 border-b border-border">
                                <h2 className="text-2xl font-bold text-text-primary">{editingClass ? "Edit" : "Add New"} Class</h2>
                                <Button variant="secondary" onClick={handleClosePanel} className="!p-2 !rounded-full">
                                    <FiX size={24} />
                                </Button>
                            </div>
                            <form onSubmit={handleSubmit} className="flex-1 p-6 space-y-6 overflow-y-auto">
                                <Select id="subject" name="subject" label="Subject" value={formData.subject} onChange={handleInputChange} required>
                                    <option value="">Select Subject</option>
                                    {subjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                                </Select>
                                <Select id="tutor" name="tutor" label="Tutor" value={formData.tutor} onChange={handleInputChange} required>
                                    <option value="">Select Tutor</option>
                                    {tutors.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                                </Select>
                                <div className="grid grid-cols-1">
                                    <Input id="date" name="date" label="Date" type="date" value={formData.date} onChange={handleInputChange} required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <Input id="startTime" name="startTime" label="Start Time" type="time" value={formData.startTime} onChange={handleInputChange} required />
                                    <Input id="endTime" name="endTime" label="End Time" type="time" value={formData.endTime} onChange={handleInputChange} required />
                                </div>
                                <Input
                                    id="meetLink"
                                    name="meetLink"
                                    label="Google Meet Link"
                                    type="url"
                                    value={formData.meetLink}
                                    onChange={handleInputChange} placeholder="https://meet.google.com/..."
                                />
                                <div className="pt-4">
                                    <Button type="submit" variant="primary" className="w-full">
                                        {editingClass ? "Save Changes" : "Create Class"}
                                    </Button>
                                </div>
                            </form>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default ManageLiveClasses;
