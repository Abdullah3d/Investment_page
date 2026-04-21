import { Component } from '@angular/core';
import { Header } from "../../../../core/layout/header/header";
import { HeroComponent } from "../../components/hero/hero";
import { InvestorForm } from "../../components/investor-form/investor-form";
import { Process } from "../../components/process/process";
import { Gallery } from "../../components/gallery/gallery";
import { WhyInvest } from "../../components/why-invest/why-invest";
import { WhyRaise } from "../../components/why-raise/why-raise";
import { Projects } from "../../components/projects/projects";
import { Traction } from "../../components/traction/traction";
// import { Footer } from "../../../../core/layout/footer/footer";

@Component({
  selector: 'app-investment-page',
  imports: [Header, HeroComponent, InvestorForm, Process, Gallery, WhyInvest, WhyRaise, Projects, Traction],
  //Footer
  templateUrl: './investment-page.html',
  styleUrl: './investment-page.css',
})
export class InvestmentPage { }
