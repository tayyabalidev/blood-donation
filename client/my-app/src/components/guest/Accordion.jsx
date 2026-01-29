import { Box } from '@mui/material';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import * as React from 'react';
import { IMG_closefaq, IMG_faq } from '../../helpers/Img_Constant';

export default function AccordionUsage() {
    const [expanded, setExpanded] = React.useState(false);

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };
    return (
        <Box>
            <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')} defaultExpanded>
                <AccordionSummary
                    expandIcon={expanded === 'panel1' ? <img src={IMG_closefaq} /> : <img src={IMG_faq} />}
                    aria-controls="panel3-content"
                    id="panel3-header"
                    className='fs-18 fw-5'
                >
                    Is there a free trial available?
                </AccordionSummary>
                <AccordionDetails className='fs-16 text-gray'>
                    Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.
                </AccordionDetails>

            </Accordion>

            <Accordion expanded={expanded === 'panel2'} onChange={handleChange('panel2')}>
                <AccordionSummary
                    expandIcon={expanded === 'panel2' ? <img src={IMG_closefaq} /> : <img src={IMG_faq} />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                    className='fs-18 fw-5'
                >
                    Can other info be added to an invoice?
                </AccordionSummary>
                <AccordionDetails className='fs-16 text-gray'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
                    malesuada lacus ex, sit amet blandit leo lobortis eget.
                </AccordionDetails>
            </Accordion>

            <Accordion expanded={expanded === 'panel3'} onChange={handleChange('panel3')}>
                <AccordionSummary
                    expandIcon={expanded === 'panel3' ? <img src={IMG_closefaq} /> : <img src={IMG_faq} />}
                    aria-controls="panel2-content"
                    id="panel2-header"
                    className='fs-18 fw-5'
                >
                    Can I change my plan later?
                </AccordionSummary>
                <AccordionDetails className='fs-16 text-gray'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
                    malesuada lacus ex, sit amet blandit leo lobortis eget.
                </AccordionDetails>
            </Accordion>

            <Accordion expanded={expanded === 'panel4'} onChange={handleChange('panel4')}>
                <AccordionSummary
                    expandIcon={expanded === 'panel4' ? <img src={IMG_closefaq} /> : <img src={IMG_faq} />}
                    aria-controls="panel4-content"
                    id="panel4-header"
                    className='fs-18 fw-5'
                >
                    What is your cancellation policy?
                </AccordionSummary>
                <AccordionDetails className='fs-16 text-gray'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
                    malesuada lacus ex, sit amet blandit leo lobortis eget.
                </AccordionDetails>
            </Accordion>

            <Accordion expanded={expanded === 'panel5'} onChange={handleChange('panel5')}>
                <AccordionSummary
                    className='fs-18 fw-5'
                    expandIcon={expanded === 'panel5' ? <img src={IMG_closefaq} /> : <img src={IMG_faq} />}
                    aria-controls="panel5-content"
                    id="panel5-header"
                >
                    How does billing work?
                </AccordionSummary>
                <AccordionDetails className='fs-16 text-gray'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
                    malesuada lacus ex, sit amet blandit leo lobortis eget.
                </AccordionDetails>
            </Accordion>

            <Accordion expanded={expanded === 'panel6'} onChange={handleChange('panel6')}>
                <AccordionSummary
                    expandIcon={expanded === 'panel6' ? <img src={IMG_closefaq} /> : <img src={IMG_faq} />}
                    aria-controls="panel6-content"
                    id="panel6-header"
                    className='fs-18 fw-5'
                >
                    How do I change my account email?
                </AccordionSummary>
                <AccordionDetails className='fs-16 text-gray'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
                    malesuada lacus ex, sit amet blandit leo lobortis eget.
                </AccordionDetails>
            </Accordion>

        </Box>
    );
}
