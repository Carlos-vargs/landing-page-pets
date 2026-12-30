import Head from "next/head";
import { Fragment } from "react";
import Section1 from "@components/sections/section1/Section1";
import Section2 from "@components/sections/section2/Section2";
import Section3 from "@components/sections/section3/Section3";
import Section4 from "@components/sections/section4/Section4";
import Section5 from "@components/sections/section5/Section5";
import Section6 from "@components/sections/section6/Section6";
import Section7 from "@components/sections/section7/Section7";
import Section8 from "@components/sections/section8/Section8";

export default function Home() {
	return (
		<Fragment>
            <Head>
                <title>Kasam&apos;s House | Pet boarding and grooming</title>
                <meta name="description" content="Kasam's House offers dog and cat boarding, grooming and pet taxi, plus an online pet food shop." />
                <meta property="og:title" content="Kasam's House | Pet boarding and grooming" />
                <meta property="og:description" content="Kasam's House offers dog and cat boarding, grooming and pet taxi, plus an online pet food shop." />
            </Head>
			<Section1 />
			<Section2 />
			<Section3 />
			<Section4 />
			<Section5 />
			<Section6 />
			<Section7 />
			<Section8 />
		</Fragment>
	);
}
