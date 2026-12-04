
import { useEffect, useState } from 'react';
import { request } from '../api';
import { Empty, ErrorMessage, Loading, SuccessMessage } from '../components';

export default function AttendanceManagement() {
    const [events, setEvents] = useState([]);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [attendees, setAttendees] = useState([]);

    const [loading, setLoading] = useState(true);
    const [loadingAttendees, setLoadingAttendees] = useState(false);
    const [busy, setBusy] = useState(false);

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    // Lấy danh sách sự kiện được quyền quản lý
    useEffect(() => {
        async function getEvents() {
            try {
                const data = await request('/events/manage/all');
                setEvents(data.events || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        getEvents();
    }, []);

    // Chọn sự kiện và lấy danh sách người đăng ký
    async function chooseEvent(event) {
        setSelectedEvent(event);
        setAttendees([]);
        setError('');
        setMessage('');
        setLoadingAttendees(true);

        try {
            const data = await request(`/events/${event._id}/registrations`);
            setAttendees(data.registrations || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoadingAttendees(false);
        }
    }

    // Cập nhật trạng thái điểm danh
    async function setAttendance(userId, attended) {
        setBusy(true);
        setError('');
        setMessage('');

        try {
            const data = await request(
                `/events/${selectedEvent._id}/attendance/${userId}`,
                {
                    method: 'PATCH',
                    body: JSON.stringify({ attended })
                }
            );

            setAttendees((oldList) =>
                oldList.map((item) =>
                    item.user?._id === userId
                        ? { ...item, attended: data.attended }
                        : item
                )
            );

            setMessage(data.message || 'Đã cập nhật điểm danh.');
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <section className="container page">
            <div className="page-heading">
                <span className="eyebrow">QUẢN LÝ ĐIỂM DANH</span>
                <h1>Quản lý điểm danh</h1>
                <p>Chọn sự kiện để xem danh sách người đăng ký và cập nhật điểm danh.</p>
            </div>

            <ErrorMessage>{error}</ErrorMessage>
            <SuccessMessage>{message}</SuccessMessage>

            <section className="management-panel">
                <div className="section-title">
                    <div>
                        <h2>Danh sách sự kiện</h2>
                        <p>Các sự kiện bạn có quyền quản lý.</p>
                    </div>
                    <span className="status-pill approved">
                        {events.length} sự kiện
                    </span>
                </div>

                {loading ? (
                    <Loading />
                ) : events.length > 0 ? (
                    <div className="member-list">
                        {events.map((event) => (
                            <div className="member-row" key={event._id}>
                                <div className="member-info">
                                    <strong>{event.title}</strong>
                                    <span>
                                        {event.club?.name || 'Sự kiện chung'} ·{' '}
                                        {new Date(event.startAt).toLocaleString('vi-VN')}
                                    </span>
                                </div>

                                <button
                                    className={`btn btn-small ${selectedEvent?._id === event._id
                                            ? 'btn-primary'
                                            : 'btn-ghost'
                                        }`}
                                    onClick={() => chooseEvent(event)}
                                >
                                    {selectedEvent?._id === event._id
                                        ? 'Đang chọn'
                                        : 'Quản lý'}
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <Empty text="Chưa có sự kiện nào được phân quyền quản lý." />
                )}
            </section>

            {selectedEvent && (
                <section className="management-panel">
                    <div className="section-title">
                        <div>
                            <span className="eyebrow">ĐIỂM DANH SỰ KIỆN</span>
                            <h2>{selectedEvent.title}</h2>
                            <p>Danh sách người đăng ký tham gia sự kiện.</p>
                        </div>
                    </div>

                    {loadingAttendees ? (
                        <Loading />
                    ) : attendees.length > 0 ? (
                        <div className="member-list">
                            {attendees.map((item) => (
                                <div
                                    className="member-row"
                                    key={item.user?._id}
                                >
                                    <div className="member-avatar">
                                        {item.user?.name?.[0]?.toUpperCase() || '?'}
                                    </div>

                                    <div className="member-info">
                                        <strong>{item.user?.name || 'Người dùng'}</strong>
                                        <span>
                                            {item.user?.email || item.user?.phone || 'Chưa có thông tin liên hệ'}
                                        </span>
                                    </div>

                                    <span
                                        className={`status-pill ${item.attended ? 'approved' : 'pending'
                                            }`}
                                    >
                                        {item.attended ? 'Đã điểm danh' : 'Chưa điểm danh'}
                                    </span>

                                    <button
                                        className="btn btn-small"
                                        disabled={busy}
                                        onClick={() =>
                                            setAttendance(item.user?._id, !item.attended)
                                        }
                                    >
                                        {item.attended ? 'Bỏ điểm danh' : 'Xác nhận có mặt'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <Empty text="Chưa có người đăng ký sự kiện này." />
                    )}
                </section>
            )}
        </section>
    );
}
