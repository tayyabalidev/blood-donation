import {
  Box,
  Container,
  Grid,
  Typography
} from "@mui/material";
import React from "react";
import AccordionUsage from "../../components/guest/Accordion";
import { SupportForm } from "../../components/guest/SupportForm";
import { IMG_customer } from "../../helpers/Img_Constant";
import Footer from "../../layout/guest/Footer";
import Navbar from "../../layout/guest/Navbar";



const Support = () => {

  return (
    <>
      <Box className="layout_guest ">
        <Container>
          <Navbar />
          <Box className="pb-150 pt-100">
            <Grid container>
              <Grid sm={12} xs={12} md={6} lg={6} item>
                <Box className="alignCenter  pe-10">
                  <Typography className="fs-48 fw-7 pe-10 line_base mb-3 text-redark">
                    Quick <span className="text-lightRed">solution</span> of
                    your problems
                  </Typography>
                  <Typography variant="body" className="line_base fs-20">
                    Expert specialists, a responsive feedback system, and global
                    support you can rely on.
                  </Typography>
                </Box>
              </Grid>
              <Grid sm={12} xs={12} md={6} lg={6} item>
                <img
                  src={IMG_customer}
                  alt=""
                  style={{
                    width: "50%",
                    position: "absolute",
                    top: "0px",
                    right: "0px",
                  }}
                />
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>
      <Container className="donor_form support_form mt-20">
        <Grid container>
          {/* Support Form */}
          <SupportForm />

          <Grid xs={12} sm={12} md={4} lg={4} className='info' >
            <Grid container columnSpacing={2} rowSpacing={3} className="mt-1">
              <Grid item sm={12} xs={12} md={12} lg={12}>
                <Typography className="fs-36 fw-7 text-dark mb-2">
                  Contact
                </Typography>
                <Typography className="fs-14 fw-6 text-gray mb-1 mt-3">
                  Phone:
                </Typography>

                <Typography className="fs-16 fw-6 text-dark mb-1">
                  +92 300 12121212
                </Typography>

                <Typography className="fs-14 fw-6 text-gray mb-1 mt-4">
                  Email:
                </Typography>

                <Typography className="fs-16 fw-6 text-dark mb-1">
                  support@gmail.com
                </Typography>
              </Grid>

            </Grid>
          </Grid>
        </Grid>
      </Container>

      <Box className="accordian_donor pb-3">
        <Typography className="fs-36 fw-6 text-center">
          Frequently asked questions
        </Typography>
        <Typography className="fs-20 text-center text mt-3 mb-4">
          Everything you need to know about the product and billing.
        </Typography>
        <AccordionUsage />
      </Box>
      <Footer />
    </>
  );
};

export default Support;
