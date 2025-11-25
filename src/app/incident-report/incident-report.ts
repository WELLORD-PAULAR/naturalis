import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
import { Observable } from 'rxjs';
import { user } from '@angular/fire/auth';


@Component({
selector: 'app-root',
standalone: true,
imports: [CommonModule, FormsModule],
templateUrl: './incident-report.html',
styleUrls: ['./incident-report.css']
})
export class IncidentReport {
title = signal('Incident Reports');

date = signal('');
location = signal('');
IncidentType = signal('');
damageLevel = signal('');
remarks = signal('');

reports: any[] = [];

constructor(private firestore: Firestore) {
const reportsCollection = collection(this.firestore, 'incident-reports');
collectionData(reportsCollection, { idField: 'id' })
.subscribe(data => {
this.reports = data; // Assign to array so Angular detects changes
});
}
addReport() {
const date = this.date();
const location = this.location();
const type = this.IncidentType();
const damage = this.damageLevel();
const remarks = this.remarks();
if (date && location && type && damage && remarks) {
const reportsCollection = collection(this.firestore, 'incident-reports');
addDoc(reportsCollection, { date, location, IncidentType: type, damageLevel: damage, remarks });
this.date.set('');
this.location.set('');
this.IncidentType.set('');
this.damageLevel.set('');
this.remarks.set('');
}
}
removeReport(id: string) {
const reportDoc = doc(this.firestore, `incident-reports/${id}`);
deleteDoc(reportDoc);
}
updateReport(id: string, newDate: string, newLocation: string, newType: string, newDamage: string, newRemarks: string) {
const reportDoc = doc(this.firestore, `incident-reports/${id}`);
updateDoc(reportDoc, { date: newDate, location: newLocation, IncidentType: newType, damageLevel: newDamage, remarks: newRemarks });
}
}
