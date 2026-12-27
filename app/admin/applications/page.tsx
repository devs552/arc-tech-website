'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { formatDate } from '@/lib/utils/helpers';
import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';
import { T, PageShell, PageHeader, Card, Badge, ActionBtn } from '../theme/theme';

interface JobApplication {
  _id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  resume: string;
  coverLetter: string;
  status: 'new' | 'reviewed' | 'shortlisted' | 'rejected';
  createdAt: string;
}

export default function ApplicationsAdminPage() {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await fetch('/api/applications');
      const data = await res.json();
      setApplications(data.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    setIsLoading(true);
    try {
      await fetch(`/api/applications/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      fetchApplications();
    } catch (error) {
      console.error('Error updating application:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    try {
      await fetch(`/api/applications/${id}`, { method: 'DELETE' });
      fetchApplications();
    } catch (error) {
      console.error('Error deleting application:', error);
    }
  };

  const statusVariant = (status: string) =>
    status === 'shortlisted' ? 'success' : status === 'rejected' ? 'delete' : status === 'reviewed' ? 'edit' : 'warning';

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <PageShell>
      <PageHeader title="Job Applications" subtitle="Review applicants, track progress and manage hiring decisions" />

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
        {applications.map((app) => (
          <motion.div
            key={app._id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
          >
          <Card
            onClick={() => setSelectedId(selectedId === app._id ? null : app._id)}
            hoverable
            style={{ padding: 24, cursor: 'pointer' }}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 style={{ fontWeight: 700, fontSize: 18, color: T.headingText }}>{app.name}</h3>
                <p style={{ color: T.mutedText, fontSize: 13 }}>{app.position}</p>
              </div>
              <Badge label={app.status} variant={statusVariant(app.status)} />
            </div>

            <p style={{ color: T.mutedText, fontSize: 13, marginBottom: 8 }}>
              {app.email} • {app.phone} • {formatDate(app.createdAt)}
            </p>

            {selectedId === app._id && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 pt-4 space-y-3" style={{ borderTop: `1px solid ${T.divider}` }}>
                <div>
                  <h4 style={{ fontWeight: 600, color: T.headingText, marginBottom: 8 }}>Cover Letter</h4>
                  <div style={{ background: T.expandBg, border: `1px solid ${T.divider}`, padding: 14, borderRadius: 12 }}>
                    <p style={{ color: T.mutedText, fontSize: 13, whiteSpace: 'pre-wrap' }}>{app.coverLetter}</p>
                  </div>
                </div>
                <div>
                  <h4 style={{ fontWeight: 600, color: T.headingText, marginBottom: 8 }}>Resume</h4>
                  <a href={app.resume} target="_blank" rel="noopener noreferrer" style={{ color: T.editText, fontSize: 13 }}>
                    View Resume
                  </a>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {['reviewed', 'shortlisted', 'rejected'].map((status) => (
                    <ActionBtn
                      key={status}
                      variant={status === 'shortlisted' ? 'success' : status === 'rejected' ? 'delete' : 'edit'}
                      onClick={(e) => { e.stopPropagation(); updateStatus(app._id, status); }}
                      disabled={isLoading}
                    >
                      Mark {status.charAt(0).toUpperCase() + status.slice(1)}
                    </ActionBtn>
                  ))}
                  <ActionBtn variant="delete" onClick={(e) => { e.stopPropagation(); handleDelete(app._id); }}>
                    Delete
                  </ActionBtn>
                </div>
              </motion.div>
            )}
          </Card>
          </motion.div>
        ))}
      </motion.div>
        </PageShell>
        </div>
      </div>
    
  );
}
