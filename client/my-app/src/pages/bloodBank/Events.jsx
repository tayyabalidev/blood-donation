import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Box, Button, Typography } from '@mui/material';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import {
    IMG_donateblood,
    IMG_takeblood
} from '../../helpers/Img_Constant';
import api from '../../Api_interceptor/Api_interceptor'
import EventModal from '../../components/modals/EventModal';

const localizer = momentLocalizer(moment);

const Events = () => {
    const [calendarEventsArray, setCalendarEventsArray] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [event, setEvent] = useState()
    const [calendarDate, setCalendarDate] = useState(new Date());


    const fetchData = async (start, end) => {
        setIsLoading(true)
        try {
            api.get(`/bloodbank/events?start=${start}&end=${end}`).then((response) => {
                const events = convertArrayToCalendarEvents(response.data.data.events);
                setCalendarEventsArray(events);
                setIsLoading(false);
                console.log(calendarEventsArray)
            })
                .catch(() => {
                    setIsLoading(false)
                });
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    function convertArrayToCalendarEvents(arrayOfEvents) {
        const events = [];
        arrayOfEvents.forEach((event) => {
            if (event.event_date) {
                const eventDate = new Date(event.event_date);

                const mainEvent = {
                    id: event._id,
                    title: event?.title,
                    type: event?.event_type,
                    start: eventDate,  // Use eventDate directly as start
                    end: eventDate,    // Use the same date for a single-day event
                    item: event
                };

                events.push(mainEvent);
            }
        });

        return events;
    }



    const handleDateChange = (date, view, action) => {


        // const start = moment(date).subtract(1, 'months').endOf('month').startOf('week').toISOString();
        // const end = moment(date).add(1, 'months').endOf('month').startOf('week').toISOString();

        const start = moment(date).startOf("month").toISOString();
        const end = moment(date).endOf("month").toISOString();
        console.log(start, end)

        fetchData(start, end);

        // Update the calendar's date state only if it's defined
        if (date) {
            setCalendarDate(date.toISOString()); // Convert date to ISO string

        }
    };







    useEffect(() => {
        const start = moment().startOf("month").toISOString();
        const end = moment().endOf("month").toISOString();
        // console.log(start, end)
        fetchData(start, end);
    }, []);


    const handleEventClick = (event) => {

        setEvent(event.item)
        setOpen(true)
    };
    const handleClose = () => {
        setOpen(false)
    }

    const EventComponent = ({ event }) => (
        <Box
            style={{
                padding: "3px 0px",
                alignItems: "center",

            }}
            className='rbc-event-continues-after rbc-event-continues-prior dflex'
        >
            <Box
                className="icon"
            >
                <Box
                    style={{
                        height: "20px", marginLeft: "3px", marginRight: '5px'
                    }}
                >
                    <img src={event?.type === 'donate_blood' ? IMG_donateblood : IMG_takeblood} />
                </Box>
            </Box>
            <Typography variant='body' className='fw-5 fs-14' style={{ marginLeft: "5px", color: "#111" }}>
                {event.title}
            </Typography>
        </Box>
    );

    const formatAgendaLabel = (label) => {
        const [start, end] = label.split(' – ');

        const startDate = new Date(start);
        const endDate = new Date(end);

        const formattedStartDate = `${startDate.getDate()} ${startDate.toLocaleString('default', { month: 'short' })}, ${startDate.getFullYear()}`;
        const formattedEndDate = `${endDate.getDate()} ${endDate.toLocaleString('default', { month: 'short' })}, ${endDate.getFullYear()}`;


        return `${formattedStartDate} – ${formattedEndDate}`;
    };



    const CustomToolbar = (toolbar) => {
        const goToBack = () => {
            toolbar.onNavigate("PREV");
        };
        const goToNext = () => {
            toolbar.onNavigate("NEXT");
        };




        return (
            <Box class="rbc-toolbar">
                <Box variant='body' class="rbc">
                    <ArrowBackIosIcon
                        className="me-2 control_icon pt-1"
                        onClick={goToBack}
                    />
                    <Typography variant='body' class="rbc-toolbar-label">
                        <Typography variant='body' className="toolbar_label ">
                            {toolbar.view === "agenda" ? formatAgendaLabel(toolbar.label) : toolbar.label}
                        </Typography>
                    </Typography>
                    <ArrowForwardIosIcon
                        className="ms-2 control_icon pt-1"
                        onClick={goToNext}
                    />
                </Box>
                <Typography variant='body' class="rbc">
                    <Button
                        type="button"
                        className={`view_button text-capitalize  ${toolbar.view === "month" ? "view_active" : ""
                            } me-2`}
                        onClick={() => toolbar.onView("month")}
                    >
                        months
                    </Button>
                    <Button
                        type="button"
                        className={`view_button text-capitalize ${toolbar.view === "agenda" ? "view_active" : ""
                            }`}
                        onClick={() => toolbar.onView("agenda")}
                    >
                        agenda
                    </Button>
                </Typography>
            </Box>
        );
    };

    const calculateRowHeight = (events) => {
        const maxEventsInRow = getMaxEventsInRow(events);
        const minHeightPerEvent = 600; // Minimum height for each event
        const bufferHeight = 100; // Additional buffer height
        let rowHeight = maxEventsInRow * minHeightPerEvent + bufferHeight;
        rowHeight = rowHeight < 600 ? 600 : 900;
        return rowHeight;
    };

    // Function to get the maximum number of events in any row
    const getMaxEventsInRow = (events) => {
        let maxEvents = 0;
        events.forEach(event => {
            const overlappingEvents = events.filter(
                e => e.start < event.end && e.end > event.start
            );
            maxEvents = Math.max(maxEvents, overlappingEvents.length);
        });
        return maxEvents;
    };

    const customMessages = {
        noEventsInRange: '',
    };





    return (
        <Box className='dashboardContainer'>
            {isLoading && <div className="calender_loader">Loading...</div>}

            <Calendar
                localizer={localizer}
                events={calendarEventsArray}
                startAccessor="start"
                endAccessor="end"
                style={{ height: calculateRowHeight(calendarEventsArray) }}
                onSelectEvent={handleEventClick}
                onNavigate={handleDateChange}
                views={["month", "agenda"]}
                showAllEvents={true}
                components={{
                    event: EventComponent,
                    toolbar: CustomToolbar
                }}
                messages={customMessages}
                date={new Date(calendarDate)} // Ensure this is a Date object
            />

            <EventModal
                open={open}
                setOpen={setOpen}
                handleClose={handleClose}
                event={event}
            />
        </Box>

    )
};
export default Events;
